import { randomUUID } from "crypto";
import { AuditEventRepository } from "@data/auditEventRepository";
import { AuditEvent } from "@core/types";
import { publishFleetEvent } from "./eventBridgePublisher";

export class FleetOutbox {
  constructor(private readonly auditRepository: AuditEventRepository) {}

  async publish(
    aggregateId: string,
    aggregateType: AuditEvent["aggregateType"],
    eventType: string,
    payload: Record<string, unknown>,
  ): Promise<void> {
    const eventId = randomUUID();
    const record: AuditEvent = {
      auditId: randomUUID(),
      eventId,
      aggregateId,
      aggregateType,
      eventType,
      payload,
      createdAt: new Date().toISOString(),
    };
    await this.auditRepository.append(record);
    await publishFleetEvent(eventType, { eventId, ...payload });
  }
}
