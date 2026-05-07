import * as cdk from "aws-cdk-lib";
import { Construct } from "constructs";
import * as apigateway from "aws-cdk-lib/aws-apigateway";
import * as lambda from "aws-cdk-lib/aws-lambda";

type Props = cdk.StackProps & {
  taskApiHandler: lambda.IFunction;
  robotCommandHandler: lambda.IFunction;
};

export class ApiStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props: Props) {
    super(scope, id, props);

    const api = new apigateway.RestApi(this, "RoboFleetOpsApi", {
      restApiName: "RoboFleetOps API",
      deployOptions: { stageName: "dev" },
    });

    const tasks = api.root.addResource("tasks");
    tasks.addMethod("POST", new apigateway.LambdaIntegration(props.taskApiHandler));
    tasks.addMethod("GET", new apigateway.LambdaIntegration(props.taskApiHandler));
    tasks.addResource("{taskId}").addMethod(
      "GET",
      new apigateway.LambdaIntegration(props.taskApiHandler),
    );

    const robots = api.root.addResource("robots");
    robots.addMethod("GET", new apigateway.LambdaIntegration(props.taskApiHandler));
    const robot = robots.addResource("{robotId}");
    robot.addMethod("GET", new apigateway.LambdaIntegration(props.taskApiHandler));
    robot.addResource("pause").addMethod(
      "POST",
      new apigateway.LambdaIntegration(props.robotCommandHandler),
    );
    robot.addResource("resume").addMethod(
      "POST",
      new apigateway.LambdaIntegration(props.robotCommandHandler),
    );
    robot.addResource("emergency-stop").addMethod(
      "POST",
      new apigateway.LambdaIntegration(props.robotCommandHandler),
    );
    robot.addResource("send-to-charge").addMethod(
      "POST",
      new apigateway.LambdaIntegration(props.robotCommandHandler),
    );
  }
}
