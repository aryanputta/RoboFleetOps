import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, PutCommand, QueryCommand } from "@aws-sdk/lib-dynamodb";
import { AuditEvent } from "@core/types";
import { getRequiredEnv } from "@core/env";

const client = DynamoDBDocumentClient.from(new DynamoDBClient({}));
const tableName = getRequiredEnv("AUDIT_EVENT_TABLE");

export class AuditEventRepository {
  async append(event: AuditEvent): Promise<void> {
    await client.send(new PutCommand({ TableName: tableName, Item: event }));
  }

  async listByAggregate(aggregateId: string): Promise<AuditEvent[]> {
    const response = await client.send(
      new QueryCommand({
        TableName: tableName,
        IndexName: "aggregateId-createdAt-index",
        KeyConditionExpression: "aggregateId = :aggregateId",
        ExpressionAttributeValues: { ":aggregateId": aggregateId },
      }),
    );
    return (response.Items ?? []) as AuditEvent[];
  }
}
