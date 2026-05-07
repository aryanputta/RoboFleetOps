import { isDuplicateTelemetry, isStaleTelemetry } from "../../packages/core/idempotency";
import { RobotState, RobotTelemetry } from "../../packages/core/types";

test("duplicate telemetry is rejected when sequence is not newer", () => {
  const state: RobotState = {
    robotId: "robot-1",
    status: "IDLE",
    batteryPercent: 80,
    x: 0,
    y: 0,
    zone: "A",
    healthScore: 1,
    reportedStateVersion: 4,
    lastSequenceNumber: 10,
    updatedAt: new Date().toISOString(),
    version: 1,
  };
  const telemetry: RobotTelemetry = {
    eventId: "event-1",
    robotId: "robot-1",
    timestamp: new Date().toISOString(),
    batteryPercent: 79,
    x: 0,
    y: 0,
    zone: "A",
    status: "IDLE",
    velocity: 0,
    temperature: 35,
    networkRssi: -50,
    sequenceNumber: 10,
    reportedStateVersion: 5,
  };
  expect(isDuplicateTelemetry(telemetry, state)).toBe(true);
});

test("old telemetry becomes stale", () => {
  const telemetry: RobotTelemetry = {
    eventId: "event-2",
    robotId: "robot-2",
    timestamp: "2020-01-01T00:00:00.000Z",
    batteryPercent: 40,
    x: 1,
    y: 1,
    zone: "A",
    status: "IDLE",
    velocity: 0,
    temperature: 30,
    networkRssi: -60,
    sequenceNumber: 1,
    reportedStateVersion: 1,
  };
  expect(isStaleTelemetry(telemetry)).toBe(true);
});
