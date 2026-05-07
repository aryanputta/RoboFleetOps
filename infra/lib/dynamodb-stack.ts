import * as cdk from "aws-cdk-lib";
import { Construct } from "constructs";
import * as dynamodb from "aws-cdk-lib/aws-dynamodb";

export class DynamoDbStack extends cdk.Stack {
  public readonly tables: Record<string, dynamodb.Table>;

  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    const createTable = (name: string, partitionKey: string): dynamodb.Table =>
      new dynamodb.Table(this, name, {
        tableName: name,
        partitionKey: { name: partitionKey, type: dynamodb.AttributeType.STRING },
        billingMode: dynamodb.BillingMode.PAY_PER_REQUEST,
        pointInTimeRecovery: true,
        removalPolicy: cdk.RemovalPolicy.DESTROY,
      });

    const robotState = createTable("RobotStateTable", "robotId");
    robotState.addGlobalSecondaryIndex({
      indexName: "zone-status-index",
      partitionKey: { name: "zone", type: dynamodb.AttributeType.STRING },
      sortKey: { name: "status", type: dynamodb.AttributeType.STRING },
    });

    const task = createTable("TaskTable", "taskId");
    task.addGlobalSecondaryIndex({
      indexName: "status-createdAt-index",
      partitionKey: { name: "status", type: dynamodb.AttributeType.STRING },
      sortKey: { name: "createdAt", type: dynamodb.AttributeType.STRING },
    });

    const decision = createTable("SchedulerDecisionTable", "decisionId");
    const ops = createTable("OpsRecommendationTable", "recommendationId");
    const processedEvent = createTable("ProcessedEventTable", "dedupeKey");
    const auditEvent = createTable("AuditEventTable", "auditId");
    auditEvent.addGlobalSecondaryIndex({
      indexName: "aggregateId-createdAt-index",
      partitionKey: { name: "aggregateId", type: dynamodb.AttributeType.STRING },
      sortKey: { name: "createdAt", type: dynamodb.AttributeType.STRING },
    });

    this.tables = { robotState, task, decision, ops, processedEvent, auditEvent };
  }
}
