import { ConflictError } from "./errors";
import { RobotStatus, TaskStatus } from "./types";

const robotTransitions: Record<RobotStatus, RobotStatus[]> = {
  IDLE: ["ASSIGNED", "CHARGING", "OFFLINE", "MAINTENANCE", "EMERGENCY_STOPPED"],
  ASSIGNED: ["MOVING", "OFFLINE", "FAILED", "EMERGENCY_STOPPED"],
  MOVING: ["PICKING", "DELIVERING", "LOW_BATTERY", "FAILED", "OFFLINE", "EMERGENCY_STOPPED"],
  PICKING: ["DELIVERING", "FAILED", "OFFLINE", "EMERGENCY_STOPPED"],
  DELIVERING: ["IDLE", "CHARGING", "FAILED", "OFFLINE", "EMERGENCY_STOPPED"],
  CHARGING: ["IDLE", "OFFLINE", "MAINTENANCE"],
  LOW_BATTERY: ["CHARGING", "OFFLINE", "FAILED"],
  FAILED: ["MAINTENANCE"],
  OFFLINE: ["IDLE", "FAILED", "MAINTENANCE"],
  MAINTENANCE: ["IDLE"],
  EMERGENCY_STOPPED: ["IDLE", "MAINTENANCE"],
};

const taskTransitions: Record<TaskStatus, TaskStatus[]> = {
  PENDING: ["ASSIGNED", "FAILED", "CANCELLED", "TIMED_OUT"],
  ASSIGNED: ["IN_PROGRESS", "FAILED", "TIMED_OUT", "RETRYING"],
  IN_PROGRESS: ["COMPLETED", "FAILED", "TIMED_OUT", "RETRYING"],
  COMPLETED: [],
  FAILED: ["RETRYING", "QUARANTINED"],
  TIMED_OUT: ["RETRYING", "QUARANTINED"],
  CANCELLED: [],
  RETRYING: ["ASSIGNED", "QUARANTINED", "FAILED"],
  QUARANTINED: [],
};

export const assertRobotTransition = (
  currentStatus: RobotStatus | undefined,
  nextStatus: RobotStatus,
): void => {
  if (!currentStatus || currentStatus === nextStatus) {
    return;
  }
  if (!robotTransitions[currentStatus].includes(nextStatus)) {
    throw new ConflictError(`Invalid robot transition from ${currentStatus} to ${nextStatus}`);
  }
};

export const assertTaskTransition = (
  currentStatus: TaskStatus,
  nextStatus: TaskStatus,
): void => {
  if (currentStatus === nextStatus) {
    return;
  }
  if (!taskTransitions[currentStatus].includes(nextStatus)) {
    throw new ConflictError(`Invalid task transition from ${currentStatus} to ${nextStatus}`);
  }
};
