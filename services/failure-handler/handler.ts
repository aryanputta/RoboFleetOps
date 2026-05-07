import { SQSClient, SendMessageCommand } from "@aws-sdk/client-sqs";
import { getRequiredEnv } from "@core/env";
import { FailureEvent } from "@core/types";
import { TaskRepository } from "@data/taskRepository";
import { FleetOutbox } from "@events/outbox";
import { AuditEventRepository } from "@data/auditEventRepository";
import { putMetric } from "@core/metrics";

const client = new SQSClient({});
const repository = new TaskRepository();
const outbox = new FleetOutbox(new AuditEventRepository());

export const classifyFailure = (event: FailureEvent): "RETRY" | "QUARANTINE" => {
  return event.retryable ? "RETRY" : "QUARANTINE";
};

export const sendToDlq = async (event: FailureEvent): Promise<void> => {
  await client.send(
    new SendMessageCommand({
      QueueUrl: getRequiredEnv("TASK_DLQ_URL"),
      MessageBody: JSON.stringify(event),
    }),
  );
};

export const handler = async (event: { detail: FailureEvent }): Promise<void> => {
  const failure = event.detail;
  const action = classifyFailure(failure);

  if (failure.taskId) {
    const task = await repository.get(failure.taskId);
    const retryCount = (task?.retryCount ?? 0) + 1;

    if (action === "RETRY" && retryCount <= 3) {
      await repository.markRetrying(failure.taskId, retryCount);
      await outbox.publish(failure.taskId, "TASK", "TASK_RETRY_REQUESTED", {
        sourceEventId: failure.eventId,
        taskId: failure.taskId,
        retryCount,
      });
      return;
    }

    await repository.quarantine(failure.taskId, failure.reason, retryCount);
  }

  await sendToDlq(failure);
  await putMetric("RoboFleetOps", {
    metricName: "DLQMessageCount",
    value: 1,
    unit: "Count",
  });
  await outbox.publish(failure.taskId ?? failure.robotId ?? "system", "SYSTEM", "TASK_QUARANTINED", {
    sourceEventId: failure.eventId,
    taskId: failure.taskId,
    robotId: failure.robotId,
    reason: failure.reason,
  });
};
