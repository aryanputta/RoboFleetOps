import {
  DynamoDBDocumentClient,
  GetCommand,
  PutCommand,
  QueryCommand,
  UpdateCommand,
} from "@aws-sdk/lib-dynamodb";
import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { getRequiredEnv } from "@core/env";
import { ConflictError } from "@core/errors";
import { RobotTask } from "@core/types";
import { assertTaskTransition } from "@core/transitions";

const client = DynamoDBDocumentClient.from(new DynamoDBClient({}));
const tableName = getRequiredEnv("TASK_TABLE");

export class TaskRepository {
  async create(task: RobotTask): Promise<void> {
    await client.send(new PutCommand({ TableName: tableName, Item: task }));
  }

  async get(taskId: string): Promise<RobotTask | undefined> {
    const response = await client.send(
      new GetCommand({ TableName: tableName, Key: { taskId } }),
    );
    return response.Item as RobotTask | undefined;
  }

  async listPending(): Promise<RobotTask[]> {
    const response = await client.send(
      new QueryCommand({
        TableName: tableName,
        IndexName: "status-createdAt-index",
        KeyConditionExpression: "#status = :status",
        ExpressionAttributeNames: { "#status": "status" },
        ExpressionAttributeValues: { ":status": "PENDING" },
      }),
    );
    return (response.Items ?? []) as RobotTask[];
  }

  async assignTaskConditionally(
    taskId: string,
    robotId: string,
    updatedAt: string,
  ): Promise<void> {
    const current = await this.get(taskId);
    if (current) {
      assertTaskTransition(current.status, "ASSIGNED");
    }
    try {
      await client.send(
        new UpdateCommand({
          TableName: tableName,
          Key: { taskId },
          UpdateExpression:
            "SET assignedRobotId = :robotId, #status = :assigned, updatedAt = :updatedAt",
          ConditionExpression: "#status = :pending AND attribute_not_exists(assignedRobotId)",
          ExpressionAttributeNames: { "#status": "status" },
          ExpressionAttributeValues: {
            ":robotId": robotId,
            ":assigned": "ASSIGNED",
            ":pending": "PENDING",
            ":updatedAt": updatedAt,
          },
        }),
      );
    } catch (error) {
      throw new ConflictError(`Task assignment conflict: ${String(error)}`);
    }
  }

  async markFailure(taskId: string, failureReason: string, retryCount: number): Promise<void> {
    const current = await this.get(taskId);
    if (current) {
      assertTaskTransition(current.status, "FAILED");
    }
    await client.send(
      new UpdateCommand({
        TableName: tableName,
        Key: { taskId },
        UpdateExpression:
          "SET #status = :failed, failureReason = :failureReason, retryCount = :retryCount, updatedAt = :updatedAt",
        ExpressionAttributeNames: { "#status": "status" },
        ExpressionAttributeValues: {
          ":failed": "FAILED",
          ":failureReason": failureReason,
          ":retryCount": retryCount,
          ":updatedAt": new Date().toISOString(),
        },
      }),
    );
  }

  async markRetrying(taskId: string, retryCount: number): Promise<void> {
    const current = await this.get(taskId);
    if (current) {
      assertTaskTransition(current.status, "RETRYING");
    }
    await client.send(
      new UpdateCommand({
        TableName: tableName,
        Key: { taskId },
        UpdateExpression:
          "SET #status = :retrying, retryCount = :retryCount, updatedAt = :updatedAt",
        ExpressionAttributeNames: { "#status": "status" },
        ExpressionAttributeValues: {
          ":retrying": "RETRYING",
          ":retryCount": retryCount,
          ":updatedAt": new Date().toISOString(),
        },
      }),
    );
  }

  async quarantine(taskId: string, failureReason: string, retryCount: number): Promise<void> {
    await client.send(
      new UpdateCommand({
        TableName: tableName,
        Key: { taskId },
        UpdateExpression:
          "SET #status = :quarantined, failureReason = :failureReason, retryCount = :retryCount, updatedAt = :updatedAt",
        ExpressionAttributeNames: { "#status": "status" },
        ExpressionAttributeValues: {
          ":quarantined": "QUARANTINED",
          ":failureReason": failureReason,
          ":retryCount": retryCount,
          ":updatedAt": new Date().toISOString(),
        },
      }),
    );
  }
}
