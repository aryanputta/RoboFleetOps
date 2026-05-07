import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, GetCommand, PutCommand } from "@aws-sdk/lib-dynamodb";
import { getRequiredEnv } from "@core/env";
import { ConflictError } from "@core/errors";
import { ProcessedEvent } from "@core/types";

const client = DynamoDBDocumentClient.from(new DynamoDBClient({}));
const tableName = getRequiredEnv("PROCESSED_EVENT_TABLE");

export class ProcessedEventRepository {
  async get(dedupeKey: string): Promise<ProcessedEvent | undefined> {
    const response = await client.send(
      new GetCommand({ TableName: tableName, Key: { dedupeKey } }),
    );
    return response.Item as ProcessedEvent | undefined;
  }

  async putIfAbsent(record: ProcessedEvent): Promise<void> {
    try {
      await client.send(
        new PutCommand({
          TableName: tableName,
          Item: record,
          ConditionExpression: "attribute_not_exists(dedupeKey)",
        }),
      );
    } catch (error) {
      throw new ConflictError(`Duplicate processed event: ${String(error)}`);
    }
  }
}
