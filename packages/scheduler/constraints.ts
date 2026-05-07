import { RobotState, RobotTask } from "@core/types";

export const isRobotEligible = (robot: RobotState, task: RobotTask): boolean => {
  if (robot.zone !== task.zone) {
    return false;
  }

  if (
    robot.status === "OFFLINE" ||
    robot.status === "FAILED" ||
    robot.status === "CHARGING" ||
    robot.status === "MAINTENANCE" ||
    robot.status === "EMERGENCY_STOPPED"
  ) {
    return false;
  }

  if (robot.isPaused || robot.isEmergencyStopped || robot.currentTaskId) {
    return false;
  }

  return robot.batteryPercent >= task.requiredBatteryPercent;
};
