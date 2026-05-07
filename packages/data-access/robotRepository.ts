import {
  DynamoDBDocumentClient,
  GetCommand,
  PutCommand,
  QueryCommand,
  ScanCommand,
  UpdateCommand,
} from "@aws-sdk/lib-dynamodb";
import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { getRequiredEnv } from "@core/env";
import { ConflictError } from "@core/errors";
import { RobotState } from "@core/types";
import { assertRobotTransition } from "@core/transitions";

const client = DynamoDBDocumentClient.from(new DynamoDBClient({}));
const tableName = getRequiredEnv("ROBOT_STATE_TABLE");

export class RobotRepository {
  async get(robotId: string): Promise<RobotState | undefined> {
    const response = await client.send(
      new GetCommand({ TableName: tableName, Key: { robotId } }),
    );
    return response.Item as RobotState | undefined;
  }

  async upsert(state: RobotState): Promise<void> {
    await client.send(new PutCommand({ TableName: tableName, Item: state }));
  }

  async updateFromTelemetry(state: RobotState): Promise<void> {
    const current = await this.get(state.robotId);
    assertRobotTransition(current?.status, state.status);
    try {
      await client.send(
        new UpdateCommand({
          TableName: tableName,
          Key: { robotId: state.robotId },
          UpdateExpression:
            "SET #status = :status, batteryPercent = :batteryPercent, #x = :x, #y = :y, zone = :zone, healthScore = :healthScore, currentTaskId = :currentTaskId, reportedStateVersion = :reportedStateVersion, lastSequenceNumber = :lastSequenceNumber, updatedAt = :updatedAt, lastHeartbeatAt = :lastHeartbeatAt, leaseExpiresAt = :leaseExpiresAt, version = if_not_exists(version, :zero) + :one",
          ExpressionAttributeNames: {
            "#status": "status",
            "#x": "x",
            "#y": "y",
          },
          ExpressionAttributeValues: {
            ":status": state.status,
            ":batteryPercent": state.batteryPercent,
            ":x": state.x,
            ":y": state.y,
            ":zone": state.zone,
            ":healthScore": state.healthScore,
            ":currentTaskId": state.currentTaskId,
            ":reportedStateVersion": state.reportedStateVersion,
            ":lastSequenceNumber": state.lastSequenceNumber,
            ":updatedAt": state.updatedAt,
            ":lastHeartbeatAt": state.lastHeartbeatAt ?? state.updatedAt,
            ":leaseExpiresAt": state.leaseExpiresAt,
            ":zero": 0,
            ":one": 1,
          },
          ConditionExpression:
            "attribute_not_exists(lastSequenceNumber) OR :lastSequenceNumber > lastSequenceNumber",
        }),
      );
    } catch (error) {
      throw new ConflictError(`Telemetry update rejected: ${String(error)}`);
    }
  }

  async listAvailableByZone(zone: string): Promise<RobotState[]> {
    const response = await client.send(
      new QueryCommand({
        TableName: tableName,
        IndexName: "zone-status-index",
        KeyConditionExpression: "zone = :zone AND #status = :status",
        ExpressionAttributeNames: { "#status": "status" },
        ExpressionAttributeValues: {
          ":zone": zone,
          ":status": "IDLE",
        },
      }),
    );
    return (response.Items ?? []) as RobotState[];
  }

  async claimLease(robotId: string, taskId: string, leaseExpiresAt: string): Promise<void> {
    try {
      await client.send(
        new UpdateCommand({
          TableName: tableName,
          Key: { robotId },
          UpdateExpression:
            "SET currentTaskId = :taskId, leaseExpiresAt = :leaseExpiresAt, #status = :assigned, updatedAt = :updatedAt",
          ConditionExpression:
            "attribute_not_exists(currentTaskId) OR currentTaskId = :taskId OR leaseExpiresAt < :updatedAt",
          ExpressionAttributeNames: { "#status": "status" },
          ExpressionAttributeValues: {
            ":taskId": taskId,
            ":leaseExpiresAt": leaseExpiresAt,
            ":assigned": "ASSIGNED",
            ":updatedAt": new Date().toISOString(),
          },
        }),
      );
    } catch (error) {
      throw new ConflictError(`Robot lease conflict: ${String(error)}`);
    }
  }

  async listAll(): Promise<RobotState[]> {
    const response = await client.send(new ScanCommand({ TableName: tableName }));
    return (response.Items ?? []) as RobotState[];
  }
}
