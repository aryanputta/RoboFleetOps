# Operational Runbook

## Alarms
- DLQ visible messages > 0
- Lambda errors >= 1
- Scheduler latency above target
- Offline robot count above threshold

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
