import type { SQSHandler } from "aws-lambda";
import { TaskRepository } from "@data/taskRepository";
import { RobotRepository } from "@data/robotRepository";
import { SchedulerDecisionRepository } from "@data/schedulerDecisionRepository";
import { createLogger } from "@core/logger";
import { chooseBestRobot } from "@scheduler/assignment";
import { isRobotEligible } from "@scheduler/constraints";
import { updateRobotDesiredState } from "@iot/shadowClient";
import { ConflictError } from "@core/errors";
import { putMetric } from "@core/metrics";
import { FleetOutbox } from "@events/outbox";
import { AuditEventRepository } from "@data/auditEventRepository";

const taskRepository = new TaskRepository();
const robotRepository = new RobotRepository();
const decisionRepository = new SchedulerDecisionRepository();
const logger = createLogger("scheduler");
const outbox = new FleetOutbox(new AuditEventRepository());

export const handler: SQSHandler = async () => {
  const pendingTasks = await taskRepository.listPending();

  for (const task of pendingTasks) {
    const start = Date.now();
    const robots = await robotRepository.listAvailableByZone(task.zone);
    const eligibleRobots = robots.filter((robot) => isRobotEligible(robot, task));
    const decision = chooseBestRobot(eligibleRobots, task, Date.now() - start);

    if (!decision) {
      logger.warn("No eligible robot found", { taskId: task.taskId, zone: task.zone });
      continue;
    }

    try {
      const leaseExpiresAt = new Date(Date.now() + 30_000).toISOString();
      await robotRepository.claimLease(decision.selectedRobotId, task.taskId, leaseExpiresAt);
      await taskRepository.assignTaskConditionally(
        task.taskId,
        decision.selectedRobotId,
        new Date().toISOString(),
      );
      await decisionRepository.writeSchedulerDecision(decision);
      await updateRobotDesiredState(decision.selectedRobotId, {
        commandType: "RESUME",
        reason: `Assigned task ${task.taskId}`,
      });
      await putMetric("RoboFleetOps", {
        metricName: "TaskAssignmentLatency",
        value: decision.decisionLatencyMs,
        unit: "Milliseconds",
      });
      await outbox.publish(task.taskId, "TASK", "TASK_ASSIGNED", {
        sourceEventId: task.eventId,
        taskId: task.taskId,
        robotId: decision.selectedRobotId,
        decisionId: decision.decisionId,
      });
    } catch (error) {
      if (error instanceof ConflictError) {
        logger.warn("Assignment conflict", { taskId: task.taskId });
        await putMetric("RoboFleetOps", {
          metricName: "SchedulerConflictCount",
          value: 1,
          unit: "Count",
        });
        await outbox.publish(task.taskId, "TASK", "CONDITIONAL_ASSIGNMENT_CONFLICT", {
          sourceEventId: task.eventId,
          taskId: task.taskId,
          reason: "Task was updated concurrently",
        });
        continue;
      }
      throw error;
    }
  }
};
