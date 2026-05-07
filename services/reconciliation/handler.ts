import { RobotRepository } from "@data/robotRepository";
import { TaskRepository } from "@data/taskRepository";
import { ReconciliationFinding } from "@core/types";
import { nowIso } from "@core/time";
import { FleetOutbox } from "@events/outbox";
import { AuditEventRepository } from "@data/auditEventRepository";
import { putMetric } from "@core/metrics";

const robotRepository = new RobotRepository();
const taskRepository = new TaskRepository();
const outbox = new FleetOutbox(new AuditEventRepository());

export const handler = async (): Promise<ReconciliationFinding[]> => {
  const robots = await robotRepository.listAll().catch(() => []);
  const pendingTasks = await taskRepository.listPending().catch(() => []);
  const pendingTaskIds = new Set(pendingTasks.map((task) => task.taskId));
  const findings: ReconciliationFinding[] = [];

  for (const robot of robots) {
    if (robot.lastHeartbeatAt && Date.now() - new Date(robot.lastHeartbeatAt).getTime() > 60_000) {
      findings.push({
        robotId: robot.robotId,
        findingType: "OFFLINE",
        severity: "HIGH",
        summary: "Robot heartbeat older than 60 seconds.",
        repairAction: "Mark robot offline and inspect IoT connectivity.",
        createdAt: nowIso(),
      });
    }

    if (robot.currentTaskId && pendingTaskIds.has(robot.currentTaskId)) {
      findings.push({
        robotId: robot.robotId,
        findingType: "TASK_MISMATCH",
        severity: "MEDIUM",
        summary: "Robot references a task that still appears pending.",
        repairAction: "Compare task assignment event, shadow desired state, and current lease.",
        createdAt: nowIso(),
      });
    }

    if (robot.leaseExpiresAt && new Date(robot.leaseExpiresAt).getTime() < Date.now()) {
      findings.push({
        robotId: robot.robotId,
        findingType: "LEASE_EXPIRED",
        severity: "MEDIUM",
        summary: "Robot lease expired before task completion was observed.",
        repairAction: "Release stale lease or reassign task safely.",
        createdAt: nowIso(),
      });
    }
  }

  for (const finding of findings) {
    await outbox.publish(finding.robotId, "ROBOT", "RECONCILIATION_FINDING", finding);
  }

  if (findings.length) {
    await putMetric("RoboFleetOps", {
      metricName: "ReconciliationFindingCount",
      value: findings.length,
      unit: "Count",
    });
  }

  return findings;
};
