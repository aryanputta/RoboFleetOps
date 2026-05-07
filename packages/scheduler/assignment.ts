import { randomUUID } from "crypto";
import { RobotState, RobotTask, SchedulerDecision } from "@core/types";
import { calculateRobotScore } from "./scoring";

export const chooseBestRobot = (
  robots: RobotState[],
  task: RobotTask,
  decisionLatencyMs: number,
): SchedulerDecision | undefined => {
  const scored = robots.map((robot) => ({
    robot,
    score: calculateRobotScore(robot, task),
  }));

  scored.sort((left, right) => right.score.finalScore - left.score.finalScore);
  const winner = scored[0];

  if (!winner) {
    return undefined;
  }

  return {
    decisionId: randomUUID(),
    taskId: task.taskId,
    selectedRobotId: winner.robot.robotId,
    candidateRobots: scored.map((entry) => entry.robot.robotId),
    decisionLatencyMs,
    createdAt: new Date().toISOString(),
    ...winner.score,
  };
};
