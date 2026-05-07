import type { APIGatewayProxyEventV2, APIGatewayProxyResultV2 } from "aws-lambda";
import { randomUUID } from "crypto";
import { TaskRepository } from "@data/taskRepository";
import { RobotRepository } from "@data/robotRepository";
import { RobotTask } from "@core/types";
import { nowIso } from "@core/time";
import { FleetOutbox } from "@events/outbox";
import { AuditEventRepository } from "@data/auditEventRepository";

const taskRepository = new TaskRepository();
const robotRepository = new RobotRepository();
const outbox = new FleetOutbox(new AuditEventRepository());

const response = (statusCode: number, body: unknown): APIGatewayProxyResultV2 => ({
  statusCode,
  body: JSON.stringify(body),
});

export const handler = async (
  event: APIGatewayProxyEventV2,
): Promise<APIGatewayProxyResultV2> => {
  const method = event.requestContext.http.method;
  const path = event.rawPath;

  if (method === "POST" && path === "/tasks") {
    const payload = JSON.parse(event.body ?? "{}");
    const timestamp = nowIso();
    const task: RobotTask = {
      taskId: randomUUID(),
      eventId: randomUUID(),
      taskType: payload.taskType,
      priority: payload.priority ?? 5,
      sourceLocation: payload.sourceLocation,
      destinationLocation: payload.destinationLocation,
      requiredBatteryPercent: payload.requiredBatteryPercent ?? 30,
      zone: payload.zone,
      status: "PENDING",
      createdAt: timestamp,
      updatedAt: timestamp,
      retryCount: 0,
    };
    await taskRepository.create(task);
    await outbox.publish(task.taskId, "TASK", "TASK_CREATED", task);
    return response(201, task);
  }

  if (method === "GET" && path === "/tasks") {
    return response(200, await taskRepository.listPending());
  }

  if (method === "GET" && path.startsWith("/tasks/")) {
    const taskId = event.pathParameters?.taskId ?? path.split("/").at(-1);
    return response(200, await taskRepository.get(taskId ?? ""));
  }

  if (method === "GET" && path === "/robots") {
    return response(200, { message: "Use a zone-specific query in production." });
  }

  if (method === "GET" && path.startsWith("/robots/")) {
    const robotId = event.pathParameters?.robotId ?? path.split("/").at(-1);
    return response(200, await robotRepository.get(robotId ?? ""));
  }

  return response(404, { message: "Not found" });
};
