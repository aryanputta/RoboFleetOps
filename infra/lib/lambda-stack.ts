import * as cdk from "aws-cdk-lib";
import { Construct } from "constructs";
import * as lambda from "aws-cdk-lib/aws-lambda";
import * as nodejs from "aws-cdk-lib/aws-lambda-nodejs";
import * as dynamodb from "aws-cdk-lib/aws-dynamodb";
import * as sqs from "aws-cdk-lib/aws-sqs";
import * as path from "path";

type Props = cdk.StackProps & {
  tables: Record<string, dynamodb.Table>;
  queues: { taskQueue: sqs.Queue; taskDlq: sqs.Queue };
  iotTopicRuleName: string;
};

export class LambdaStack extends cdk.Stack {
  public readonly handlers: Record<string, nodejs.NodejsFunction>;

  constructor(scope: Construct, id: string, props: Props) {
    super(scope, id, props);

    const createHandler = (name: string, entry: string): nodejs.NodejsFunction =>
      new nodejs.NodejsFunction(this, name, {
        entry: path.join(__dirname, "..", "..", entry),
        handler: "handler",
        runtime: lambda.Runtime.NODEJS_22_X,
        timeout: cdk.Duration.seconds(15),
        memorySize: 512,
        bundling: { externalModules: ["aws-sdk"] },
        environment: {
          ROBOT_STATE_TABLE: props.tables.robotState.tableName,
          TASK_TABLE: props.tables.task.tableName,
          SCHEDULER_DECISION_TABLE: props.tables.decision.tableName,
          OPS_RECOMMENDATION_TABLE: props.tables.ops.tableName,
          PROCESSED_EVENT_TABLE: props.tables.processedEvent.tableName,
          AUDIT_EVENT_TABLE: props.tables.auditEvent.tableName,
          TASK_QUEUE_URL: props.queues.taskQueue.queueUrl,
          TASK_DLQ_URL: props.queues.taskDlq.queueUrl,
          EVENT_BUS_NAME: "default",
          IOT_DATA_ENDPOINT: "example-ats.iot.us-east-1.amazonaws.com",
        },
      });

    const telemetry = createHandler("TelemetryIngestionFn", "services/telemetry-ingestion/handler.ts");
    const taskApi = createHandler("TaskApiFn", "services/task-api/handler.ts");
    const scheduler = createHandler("SchedulerFn", "services/scheduler/handler.ts");
    const robotCommand = createHandler("RobotCommandFn", "services/robot-command/handler.ts");
    const failureHandler = createHandler("FailureHandlerFn", "services/failure-handler/handler.ts");
    const dlqReplay = createHandler("DlqReplayFn", "services/dlq-replay/handler.ts");
    const opsAgent = createHandler("OpsAgentFn", "services/ops-agent/handler.ts");
    const reconciliation = createHandler("ReconciliationFn", "services/reconciliation/handler.ts");
    const timeoutSweeper = createHandler("TimeoutSweeperFn", "services/timeout-sweeper/handler.ts");

    Object.values(props.tables).forEach((table) => {
      table.grantReadWriteData(telemetry);
      table.grantReadWriteData(taskApi);
      table.grantReadWriteData(scheduler);
      table.grantReadWriteData(failureHandler);
      table.grantReadWriteData(opsAgent);
      table.grantReadWriteData(reconciliation);
      table.grantReadWriteData(timeoutSweeper);
    });

    props.queues.taskQueue.grantConsumeMessages(scheduler);
    props.queues.taskQueue.grantSendMessages(taskApi);
    props.queues.taskDlq.grantConsumeMessages(dlqReplay);
    props.queues.taskDlq.grantSendMessages(failureHandler);

    this.handlers = {
      telemetry,
      taskApi,
      scheduler,
      robotCommand,
      failureHandler,
      dlqReplay,
      opsAgent,
      reconciliation,
      timeoutSweeper,
    };
  }
}
