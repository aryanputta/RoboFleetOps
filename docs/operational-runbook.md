# Operational Runbook

## Alarms
- DLQ visible messages > 0
- Lambda errors >= 1
- Scheduler latency above target
- Offline robot count above threshold
- Task queue oldest message age > 60s

## Alarm Response Procedures

### DLQ Depth Alarm
Symptom:
- one or more messages are visible in the task DLQ

Diagnosis:
1. Read the DLQ payload and capture `eventId`, `taskId`, `robotId`, `retryCount`, and `reason`.
2. Query audit events for the same aggregate to reconstruct the exact event sequence.
3. Inspect the task row, robot row, and latest scheduler decision.
4. Decide whether the failure is replay-safe or must stay quarantined.

Actions:
1. If replay-safe, trigger `dlq-replay`.
2. Verify a `DLQ_REPLAY_REQUESTED` audit event exists.
3. Confirm the replay path will not be suppressed by the dedupe key.
4. If not replay-safe, leave the item quarantined and record incident notes in the failure reason.

### Lambda Error Alarm
Symptom:
- any fleet Lambda reports one or more errors in the alarm window

Diagnosis:
1. Identify the exact function from the alarm.
2. Open CloudWatch logs and extract the failing `eventId` or `taskId`.
3. Classify the error as validation, conditional-write conflict, shadow failure, or code exception.
4. Check whether retries are increasing backlog or DLQ depth.

Actions:
1. Validation error: fix the producer contract or reject earlier at the edge.
2. Conflict error: inspect leases and state transitions before replay.
3. Shadow failure: reconcile desired vs reported state, then retry command.
4. Code exception: patch service, redeploy, and replay only safe failures.

### Scheduler Latency Alarm
Symptom:
- assignment latency exceeds target

Diagnosis:
1. Inspect recent scheduler decision rows and compare `decisionLatencyMs`.
2. Compare queue backlog growth in the same window.
3. Review cell-level utilization and low-battery clustering.
4. Check for stale lease churn or repeated reconciliation findings.

Actions:
1. If backlog-driven, increase scheduler throughput.
2. If one cell is weak, rebalance work away from that cell temporarily.
3. If lease churn is high, inspect stale assignment release logic before scaling concurrency.

### Offline Robot Count Alarm
Symptom:
- offline robot count exceeds threshold

Diagnosis:
1. Determine whether offline robots are concentrated in one cell.
2. Compare `lastHeartbeatAt` across the affected robots.
3. Inspect the latest accepted telemetry sequence and shadow drift.
4. Query audit events for repeated command sends without matching telemetry updates.

Actions:
1. If isolated to one cell, treat it as a local infrastructure incident.
2. Mark affected robots unavailable until reconciliation clears them.
3. Reassign only work whose leases have safely expired or been released.

### Task Queue Backlog Alarm
Symptom:
- oldest visible task age exceeds 60 seconds

Diagnosis:
1. Compare queue age with pending task count and scheduler error rate.
2. Check whether conditional assignment conflicts are spiking.
3. Inspect whether one cell is receiving disproportionate work.
4. Confirm timeout sweeper is not cycling the same tasks repeatedly.

Actions:
1. Increase scheduler throughput if the queue is healthy but underprovisioned.
2. If conflict-driven, inspect lease expiry and duplicate-assignment prevention.
3. If cell-driven, shift work away from the weakest cell until utilization normalizes.

## Debug Steps
1. Check CloudWatch logs for the affected Lambda.
2. Inspect the task and robot records in DynamoDB.
3. Compare desired vs reported state in the device shadow.
4. Review the latest scheduler decision entry for scoring and selected robot.
5. Inspect audit events for the aggregate to reconstruct the event sequence.

## DLQ Replay
1. Inspect the DLQ payload and confirm the failure is replay-safe.
2. Trigger `dlq-replay`.
3. Verify a `DLQ_REPLAY_REQUESTED` event is emitted.
4. Confirm the replay should not be suppressed by the dedupe key.

## Stuck Task Recovery
1. Mark the task failed with a retry count increment.
2. Emit a failure event.
3. Allow the failure handler to retry or quarantine based on policy.

## Reconciliation
1. Run the reconciliation Lambda.
2. Review `RECONCILIATION_FINDING` audit entries.
3. Repair expired leases or mismatched task state before reassigning work.

## Cell-Level Response
1. Determine whether the incident is fleet-wide or isolated to one operational cell.
2. Inspect per-cell utilization, low-battery concentration, and offline robots.
3. Reduce assignment pressure into the weak cell before replaying failures.
