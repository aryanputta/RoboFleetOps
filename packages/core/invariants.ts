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

export const robotsByZone = (robots: RobotState[]): Record<string, RobotState[]> => {
  return robots.reduce<Record<string, RobotState[]>>((acc, robot) => {
    acc[robot.zone] ??= [];
    acc[robot.zone].push(robot);
    return acc;
  }, {});
};

export const lowBatteryByZone = (robots: RobotState[]): Record<string, number> => {
  return Object.fromEntries(
    Object.entries(robotsByZone(robots)).map(([zone, zoneRobots]) => [
      zone,
      zoneRobots.filter((robot) => robot.batteryPercent < 20).length,
    ]),
  );
};

export const utilizationByZone = (robots: RobotState[]): Record<string, number> => {
  return Object.fromEntries(
    Object.entries(robotsByZone(robots)).map(([zone, zoneRobots]) => {
      const busy = zoneRobots.filter((robot) => Boolean(robot.currentTaskId)).length;
      return [zone, zoneRobots.length ? (busy / zoneRobots.length) * 100 : 0];
    }),
  );
};
