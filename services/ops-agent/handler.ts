import { randomUUID } from "crypto";
import { OpsRecommendationRepository } from "@data/opsRecommendationRepository";
import { OpsRecommendation } from "@core/types";
import { RobotRepository } from "@data/robotRepository";
import { TaskRepository } from "@data/taskRepository";
import {
  countLowBatteryRobots,
  countOfflineRobots,
  fleetUtilizationPercent,
  lowBatteryByZone,
  taskBacklog,
  utilizationByZone,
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
  const zoneLowBattery = lowBatteryByZone(robots);
  const zoneUtilization = utilizationByZone(robots);
  const weakestZone =
    Object.entries(zoneUtilization).sort((left, right) => left[1] - right[1])[0]?.[0] ?? "unknown";
  const weakestZoneUtilization = zoneUtilization[weakestZone] ?? 0;
  const weakestZoneLowBattery = zoneLowBattery[weakestZone] ?? 0;
  const recommendation: OpsRecommendation = {
    recommendationId: randomUUID(),
    severity: backlog > 10 || offline > 2 || weakestZoneLowBattery > 1 ? "HIGH" : "MEDIUM",
    category:
      backlog > 10
        ? "QUEUE"
        : offline > 0
          ? "ROBOT"
          : weakestZone !== "unknown"
            ? "CELL"
            : "LATENCY",
    summary: `Backlog=${backlog}, offline=${offline}, lowBattery=${lowBattery}, utilization=${utilization.toFixed(1)}%, weakestCell=${weakestZone}, weakestCellUtilization=${weakestZoneUtilization.toFixed(1)}%, weakestCellLowBattery=${weakestZoneLowBattery}.`,
    action:
      backlog > 10
        ? "Increase scheduler throughput and inspect stale robot leases."
        : offline > 0
          ? "Investigate heartbeat gaps and reconcile desired vs reported state."
          : `Inspect cell ${weakestZone} for charger contention, blocked aisles, or uneven assignment weights.`,
    createdAt: new Date().toISOString(),
  };

  await repository.create(recommendation);
};
