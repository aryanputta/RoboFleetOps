import type { APIGatewayProxyEventV2, APIGatewayProxyResultV2 } from "aws-lambda";
import { updateRobotDesiredState } from "@iot/shadowClient";
import { FleetOutbox } from "@events/outbox";
import { AuditEventRepository } from "@data/auditEventRepository";

const outbox = new FleetOutbox(new AuditEventRepository());

const mapCommand = (action: string) => {
  switch (action) {
    case "pause":
      return "PAUSE" as const;
    case "resume":
      return "RESUME" as const;
    case "emergency-stop":
      return "EMERGENCY_STOP" as const;
    case "send-to-charge":
      return "SEND_TO_CHARGE" as const;
    default:
      return undefined;
  }
};

export const handler = async (
  event: APIGatewayProxyEventV2,
): Promise<APIGatewayProxyResultV2> => {
  const robotId = event.pathParameters?.robotId;
  const action = event.rawPath.split("/").at(-1) ?? "";
  const commandType = mapCommand(action);

  if (!robotId || !commandType) {
    return { statusCode: 400, body: JSON.stringify({ message: "Invalid command" }) };
  }

  await updateRobotDesiredState(robotId, {
    commandType,
    reason: `Operator issued ${commandType}`,
  });
  await outbox.publish(robotId, "ROBOT", "ROBOT_COMMAND_SENT", {
    robotId,
    commandType,
  });

  return { statusCode: 202, body: JSON.stringify({ robotId, commandType }) };
};
