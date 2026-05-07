import { DynamoDBDocumentClient, PutCommand } from "@aws-sdk/lib-dynamodb";
import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { getRequiredEnv } from "@core/env";
import { SchedulerDecision } from "@core/types";

const client = DynamoDBDocumentClient.from(new DynamoDBClient({}));
const tableName = getRequiredEnv("SCHEDULER_DECISION_TABLE");

export class SchedulerDecisionRepository {
  async writeSchedulerDecision(decision: SchedulerDecision): Promise<void> {
    await client.send(new PutCommand({ TableName: tableName, Item: decision }));
  }
}
