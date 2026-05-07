import * as cdk from "aws-cdk-lib";
import { Construct } from "constructs";
import * as iot from "aws-cdk-lib/aws-iot";

export class IotStack extends cdk.Stack {
  public readonly iotTopicRuleName: string;

  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    const topicRule = new iot.CfnTopicRule(this, "TelemetryRule", {
      ruleName: "robofleetops-telemetry-rule",
      topicRulePayload: {
        sql: "SELECT * FROM 'robofleetops/telemetry/+'",
        actions: [],
        ruleDisabled: false,
      },
    });

    this.iotTopicRuleName = topicRule.ruleName ?? "robofleetops-telemetry-rule";
  }
}
