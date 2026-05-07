import { z } from "zod";
import { ValidationError } from "@core/errors";
import { RobotTelemetry, robotStatuses } from "@core/types";

const schema = z.object({
  eventId: z.string().min(1),
  robotId: z.string().min(1),
  timestamp: z.string().datetime(),
  batteryPercent: z.number().min(0).max(100),
  x: z.number(),
  y: z.number(),
  zone: z.string().min(1),
  status: z.enum(robotStatuses),
  currentTaskId: z.string().optional(),
  velocity: z.number(),
  temperature: z.number(),
  networkRssi: z.number(),
  errorCode: z.string().optional(),
  sequenceNumber: z.number().int().nonnegative(),
  reportedStateVersion: z.number().int().nonnegative(),
});

export const parseTelemetry = (payload: string): RobotTelemetry => {
  const result = schema.safeParse(JSON.parse(payload));
  if (!result.success) {
    throw new ValidationError(result.error.message);
  }
  return result.data;
};

export const validateTelemetry = (telemetry: RobotTelemetry): void => {
  if (telemetry.status === "FAILED" && !telemetry.errorCode) {
    throw new ValidationError("FAILED telemetry requires errorCode");
  }
};
