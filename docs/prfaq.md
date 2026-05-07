# RoboFleetOps PRFAQ

## Title
RoboFleetOps gives warehouse operators a reliable cloud control plane for robot fleets under telemetry disorder and task contention.

## Customer Problem
Warehouse teams need robots to keep moving even when telemetry arrives out of order, devices disconnect, batteries drop, or assignment races occur. Existing student robotics projects focus on motion, not on the backend service that keeps task state correct.

## Solution
RoboFleetOps ingests robot telemetry via AWS IoT Core, normalizes distributed robot state in DynamoDB, assigns work through a scheduler Lambda, updates desired state through IoT Device Shadows, and recovers failures through EventBridge, SQS, and DLQ replay.

## Customer Quote
"We need to trust that one robot gets one task, stale telemetry does not corrupt state, and failed jobs can be replayed without manual cleanup."

## FAQ
- Why AWS native: it demonstrates deployable service ownership with Lambda, DynamoDB, SQS, EventBridge, IoT Core, CloudWatch, and CDK.
- What is measured: assignment latency, duplicate rejection, stale rejection, recovery rate, queue depth, conflict rate, and estimated cloud cost.
- What makes it Amazon-style: APIs first, data models first, idempotent handlers, infra as code, alarms, and runbooks.
