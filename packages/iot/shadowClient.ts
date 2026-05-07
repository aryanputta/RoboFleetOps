import {
  GetThingShadowCommand,
  IoTDataPlaneClient,
  UpdateThingShadowCommand,
} from "@aws-sdk/client-iot-data-plane";
import { getRequiredEnv } from "@core/env";
import { RobotCommand } from "@core/types";

const client = new IoTDataPlaneClient({
  endpoint: `https://${getRequiredEnv("IOT_DATA_ENDPOINT")}`,
});

export const updateRobotDesiredState = async (
  robotId: string,
  command: RobotCommand,
): Promise<void> => {
  const payload = JSON.stringify({
    state: {
      desired: {
        commandType: command.commandType,
        reason: command.reason,
        issuedAt: new Date().toISOString(),
      },
    },
  });

  await client.send(
    new UpdateThingShadowCommand({
      thingName: robotId,
      payload: Buffer.from(payload),
    }),
  );
};

export const getRobotShadow = async (robotId: string): Promise<Uint8Array | undefined> => {
  const response = await client.send(
    new GetThingShadowCommand({ thingName: robotId }),
  );
  return response.payload;
};
