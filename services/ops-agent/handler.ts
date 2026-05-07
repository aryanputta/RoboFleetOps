import { randomUUID } from "crypto";
import { OpsRecommendationRepository } from "@data/opsRecommendationRepository";
import { OpsRecommendation } from "@core/types";
import { RobotRepository } from "@data/robotRepository";
import { TaskRepository } from "@data/taskRepository";
import {
  countLowBatteryRobots,
  countOfflineRobots,
  fleetUtilizationPercent,
  taskBacklog,
} from "@core/invariants";

const repository = new OpsRecommendationRepository();
const robotRepository = new RobotRepository();
const taskRepository = new TaskRepository();

export const handler = async (): Promise<void> => {
  const robots = await robotRepository.listAll().catch(() => []);
  const tasks = await taskRepository.listPending().catch(() => []);
  const offline = countOfflineRobots(robots);
  const lowBattery = countLowBatteryRobots(robots);
  const utilization = fleetUtilizationPercent(robots);
  const backlog = taskBacklog(tasks);
  const recommendation: OpsRecommendation = {
    recommendationId: randomUUID(),
    severity: backlog > 10 || offline > 2 ? "HIGH" : "MEDIUM",
    category: backlog > 10 ? "QUEUE" : offline > 0 ? "ROBOT" : "LATENCY",
    summary: `Backlog=${backlog}, offline=${offline}, lowBattery=${lowBattery}, utilization=${utilization.toFixed(1)}%.`,
    action:
      backlog > 10
        ? "Increase scheduler throughput and inspect stale robot leases."
        : offline > 0
          ? "Investigate heartbeat gaps and reconcile desired vs reported state."
          : "Tune charging policy and zone balancing.",
    createdAt: new Date().toISOString(),
  };

  await repository.create(recommendation);
};
