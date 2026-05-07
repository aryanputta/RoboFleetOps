import { DynamoDBDocumentClient, PutCommand } from "@aws-sdk/lib-dynamodb";
import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { getRequiredEnv } from "@core/env";
import { OpsRecommendation } from "@core/types";

const client = DynamoDBDocumentClient.from(new DynamoDBClient({}));
const tableName = getRequiredEnv("OPS_RECOMMENDATION_TABLE");

export class OpsRecommendationRepository {
  async create(recommendation: OpsRecommendation): Promise<void> {
    await client.send(new PutCommand({ TableName: tableName, Item: recommendation }));
  }
}
