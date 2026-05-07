import { calculateRobotScore } from "../../packages/scheduler/scoring";
import { RobotState, RobotTask } from "../../packages/core/types";

test("higher battery and shorter distance produce higher score", () => {
  const task: RobotTask = {
    taskId: "task-1",
    eventId: "event-1",
    taskType: "MOVE",
    priority: 1,
    sourceLocation: "0,0",
    destinationLocation: "10,10",
    requiredBatteryPercent: 20,
    zone: "A",
    status: "PENDING",
    createdAt: "2026-01-01T00:00:00Z",
    updatedAt: "2026-01-01T00:00:00Z",
    retryCount: 0,
  };

  const strong: RobotState = {
    robotId: "robot-1",
    status: "IDLE",
    batteryPercent: 90,
    x: 1,
    y: 1,
    zone: "A",
    healthScore: 1,
    reportedStateVersion: 1,
    lastSequenceNumber: 1,
    updatedAt: "2026-01-01T00:00:00Z",
    version: 1,
  };

  const weak: RobotState = {
    ...strong,
    robotId: "robot-2",
    batteryPercent: 35,
    x: 80,
    y: 80,
  };

  expect(calculateRobotScore(strong, task).finalScore).toBeGreaterThan(
    calculateRobotScore(weak, task).finalScore,
  );
});
