import { RobotState, RobotTelemetry } from "./types";
import { ageMs } from "./time";

const STALE_MS = 60_000;

export const isStaleTelemetry = (telemetry: RobotTelemetry): boolean => {
  return ageMs(telemetry.timestamp) > STALE_MS;
};

export const isDuplicateTelemetry = (
  telemetry: RobotTelemetry,
  currentState?: RobotState,
): boolean => {
  if (!currentState) {
    return false;
  }

  return telemetry.sequenceNumber <= currentState.lastSequenceNumber;
};
