import { createLogger } from "@core/logger";
import { putMetric } from "@core/metrics";
import { ConflictError } from "@core/errors";
import { parseTelemetry, validateTelemetry } from "@iot/telemetryParser";
import { RobotRepository } from "@data/robotRepository";
import { isDuplicateTelemetry, isStaleTelemetry } from "@core/idempotency";
import { RobotState, TelemetryEnvelope } from "@core/types";
import { ProcessedEventRepository } from "@data/processedEventRepository";
import { hashPayload } from "@core/hash";
import { AuditEventRepository } from "@data/auditEventRepository";
import { FleetOutbox } from "@events/outbox";

const logger = createLogger("telemetry-ingestion");
const repository = new RobotRepository();
const processedEvents = new ProcessedEventRepository();
const outbox = new FleetOutbox(new AuditEventRepository());

const toRobotState = (payload: ReturnType<typeof parseTelemetry>): RobotState => ({
  robotId: payload.robotId,
  status: payload.status,
  batteryPercent: payload.batteryPercent,
  x: payload.x,
  y: payload.y,
  zone: payload.zone,
  healthScore: payload.errorCode ? 0.2 : 1,
  currentTaskId: payload.currentTaskId,
  lastHeartbeatAt: payload.timestamp,
  reportedStateVersion: payload.reportedStateVersion,
  lastSequenceNumber: payload.sequenceNumber,
  updatedAt: payload.timestamp,
  version: payload.reportedStateVersion,
});

export const handler = async (event: TelemetryEnvelope): Promise<{ accepted: boolean }> => {
  const telemetry = parseTelemetry(event.payload);
  validateTelemetry(telemetry);
  const dedupeKey = `${telemetry.robotId}#${telemetry.sequenceNumber}`;

  try {
    await processedEvents.putIfAbsent({
      dedupeKey,
      eventId: telemetry.eventId,
      aggregateId: telemetry.robotId,
      eventType: "TELEMETRY_RECEIVED",
      createdAt: new Date().toISOString(),
      expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
      payloadHash: hashPayload(telemetry),
    });
  } catch {
    await putMetric("RoboFleetOps", {
      metricName: "DuplicateTelemetryCount",
      value: 1,
      unit: "Count",
    });
    return { accepted: false };
  }

  const current = await repository.get(telemetry.robotId);
  if (isStaleTelemetry(telemetry)) {
    await putMetric("RoboFleetOps", {
      metricName: "StaleTelemetryCount",
      value: 1,
      unit: "Count",
    });
    logger.warn("Rejected stale telemetry", { robotId: telemetry.robotId, eventId: telemetry.eventId });
    return { accepted: false };
  }

  if (isDuplicateTelemetry(telemetry, current)) {
    await putMetric("RoboFleetOps", {
      metricName: "DuplicateTelemetryCount",
      value: 1,
      unit: "Count",
    });
    logger.warn("Rejected duplicate telemetry", {
      robotId: telemetry.robotId,
      sequenceNumber: telemetry.sequenceNumber,
    });
    return { accepted: false };
  }

  try {
    await repository.updateFromTelemetry(toRobotState(telemetry));
    await putMetric("RoboFleetOps", {
      metricName: "TelemetryIngestionLatency",
      value: 1,
      unit: "Milliseconds",
    });
    await outbox.publish(telemetry.robotId, "ROBOT", "ROBOT_TELEMETRY_ACCEPTED", {
      robotId: telemetry.robotId,
      sequenceNumber: telemetry.sequenceNumber,
      status: telemetry.status,
    });
    return { accepted: true };
  } catch (error) {
    if (error instanceof ConflictError) {
      logger.warn("Conditional conflict while updating telemetry", {
        robotId: telemetry.robotId,
        eventId: telemetry.eventId,
      });
      return { accepted: false };
    }

    logger.error("Unhandled telemetry ingestion error", { error: String(error) });
    throw error;
  }
};
