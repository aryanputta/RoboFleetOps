import { RobotState, RobotTask } from "./types";

export const countOfflineRobots = (robots: RobotState[]): number =>
  robots.filter((robot) => robot.status === "OFFLINE").length;

export const countLowBatteryRobots = (robots: RobotState[]): number =>
  robots.filter((robot) => robot.batteryPercent < 20).length;

export const fleetUtilizationPercent = (robots: RobotState[]): number => {
  if (!robots.length) {
    return 0;
  }
  return (robots.filter((robot) => Boolean(robot.currentTaskId)).length / robots.length) * 100;
};

export const taskBacklog = (tasks: RobotTask[]): number => tasks.length;
