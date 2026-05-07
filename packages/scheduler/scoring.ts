import { RobotState, RobotTask, SchedulerDecision } from "@core/types";

const distance = (robot: RobotState, task: RobotTask): number => {
  const [sourceX, sourceY] = task.sourceLocation.split(",").map(Number);
  return Math.hypot(robot.x - sourceX, robot.y - sourceY);
};

const normalizeDistanceScore = (value: number): number => {
  return Math.max(0, 1 - value / 100);
};

export const calculateRobotScore = (
  robot: RobotState,
  task: RobotTask,
): Omit<SchedulerDecision, "decisionId" | "taskId" | "selectedRobotId" | "candidateRobots" | "decisionLatencyMs" | "createdAt"> => {
  const distanceScore = normalizeDistanceScore(distance(robot, task));
  const batteryScore = Math.min(1, robot.batteryPercent / 100);
  const healthScore = Math.min(1, robot.healthScore);
  const availabilityScore = robot.currentTaskId ? 0 : 1;
  const zoneScore = robot.zone === task.zone ? 1 : 0;

  const finalScore =
    distanceScore * 0.35 +
    batteryScore * 0.25 +
    healthScore * 0.2 +
    availabilityScore * 0.15 +
    zoneScore * 0.05;

  return {
    scoreBreakdown: {
      distanceScore,
      batteryScore,
      healthScore,
      availabilityScore,
      zoneScore,
    },
    batteryScore,
    distanceScore,
    healthScore,
    availabilityScore,
    zoneScore,
    finalScore,
  };
};
