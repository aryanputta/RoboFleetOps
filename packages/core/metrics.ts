import {
  CloudWatchClient,
  PutMetricDataCommand,
} from "@aws-sdk/client-cloudwatch";
import { MetricEvent } from "./types";

const client = new CloudWatchClient({});

export const putMetric = async (
  namespace: string,
  metric: MetricEvent,
): Promise<void> => {
  await client.send(
    new PutMetricDataCommand({
      Namespace: namespace,
      MetricData: [
        {
          MetricName: metric.metricName,
          Value: metric.value,
          Unit: metric.unit,
          Dimensions: Object.entries(metric.dimensions ?? {}).map(
            ([Name, Value]) => ({ Name, Value }),
          ),
        },
      ],
    }),
  );
};
