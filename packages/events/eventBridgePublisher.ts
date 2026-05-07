import { EventBridgeClient, PutEventsCommand } from "@aws-sdk/client-eventbridge";
import { getRequiredEnv } from "@core/env";

const client = new EventBridgeClient({});

export const publishFleetEvent = async (
  detailType: string,
  detail: Record<string, unknown>,
): Promise<void> => {
  await client.send(
    new PutEventsCommand({
      Entries: [
        {
          EventBusName: getRequiredEnv("EVENT_BUS_NAME"),
          Source: "robofleetops.service",
          DetailType: detailType,
          Detail: JSON.stringify(detail),
        },
      ],
    }),
  );
};
