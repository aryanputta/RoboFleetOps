import { TaskRepository } from "@data/taskRepository";
import { FleetOutbox } from "@events/outbox";
import { AuditEventRepository } from "@data/auditEventRepository";

const taskRepository = new TaskRepository();
const outbox = new FleetOutbox(new AuditEventRepository());

export const handler = async (): Promise<string[]> => {
  const pending = await taskRepository.listPending().catch(() => []);
  const timedOut: string[] = [];

  for (const task of pending) {
    if (task.timeoutAt && new Date(task.timeoutAt).getTime() < Date.now()) {
      await taskRepository.markFailure(task.taskId, "Task timed out", task.retryCount + 1);
      await outbox.publish(task.taskId, "TASK", "TASK_TIMEOUT", {
        taskId: task.taskId,
        retryCount: task.retryCount + 1,
      });
      timedOut.push(task.taskId);
    }
  }

  return timedOut;
};
