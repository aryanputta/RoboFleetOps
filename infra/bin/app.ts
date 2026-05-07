import * as cdk from "aws-cdk-lib";
import { DynamoDbStack } from "../lib/dynamodb-stack";
import { QueueStack } from "../lib/queue-stack";
import { IotStack } from "../lib/iot-stack";
import { LambdaStack } from "../lib/lambda-stack";
import { ApiStack } from "../lib/api-stack";
import { MonitoringStack } from "../lib/monitoring-stack";

const app = new cdk.App();
const env = {
  account: process.env.CDK_DEFAULT_ACCOUNT,
  region: process.env.CDK_DEFAULT_REGION ?? "us-east-1",
};

const dynamo = new DynamoDbStack(app, "RoboFleetOps-Dynamo", { env });
const queues = new QueueStack(app, "RoboFleetOps-Queues", { env });
const iot = new IotStack(app, "RoboFleetOps-Iot", { env });
const lambdas = new LambdaStack(app, "RoboFleetOps-Lambdas", {
  env,
  tables: dynamo.tables,
  queues: queues.queues,
  iotTopicRuleName: iot.iotTopicRuleName,
});
new ApiStack(app, "RoboFleetOps-Api", {
  env,
  taskApiHandler: lambdas.handlers.taskApi,
  robotCommandHandler: lambdas.handlers.robotCommand,
});
new MonitoringStack(app, "RoboFleetOps-Monitoring", {
  env,
  functions: Object.values(lambdas.handlers),
  queue: queues.queues.taskDlq,
});
