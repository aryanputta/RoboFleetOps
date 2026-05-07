import * as cdk from "aws-cdk-lib";
import { Construct } from "constructs";
import * as sqs from "aws-cdk-lib/aws-sqs";

export class QueueStack extends cdk.Stack {
  public readonly queues: { taskQueue: sqs.Queue; taskDlq: sqs.Queue };

  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    const taskDlq = new sqs.Queue(this, "TaskDlq", {
      queueName: "robofleetops-task-dlq",
      retentionPeriod: cdk.Duration.days(14),
    });

    const taskQueue = new sqs.Queue(this, "TaskQueue", {
      queueName: "robofleetops-task-queue",
      visibilityTimeout: cdk.Duration.seconds(30),
      deadLetterQueue: { queue: taskDlq, maxReceiveCount: 3 },
    });

    this.queues = { taskQueue, taskDlq };
  }
}
