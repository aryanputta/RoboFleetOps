import type { SQSHandler } from "aws-lambda";
import { FleetOutbox } from "@events/outbox";
import { AuditEventRepository } from "@data/auditEventRepository";

const outbox = new FleetOutbox(new AuditEventRepository());

export const replayDlqMessage = async (body: string): Promise<void> => {
  const payload = JSON.parse(body);
  await outbox.publish(
    payload.taskId ?? payload.robotId ?? "system",
    "SYSTEM",
    "DLQ_REPLAY_REQUESTED",
    {
      ...payload,
      replayMode: "manual",
    },
  );
};

export const handler: SQSHandler = async (event) => {
  for (const record of event.Records) {
    await replayDlqMessage(record.body);
  }
};
