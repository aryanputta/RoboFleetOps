# Architecture

```text
Robot Simulator -> AWS IoT Core -> telemetry-ingestion Lambda -> RobotStateTable + ProcessedEventTable + AuditEventTable
Operator/API -> API Gateway -> task-api Lambda -> TaskTable + TaskQueue
TaskQueue/EventBridge -> scheduler Lambda -> TaskTable + SchedulerDecisionTable + IoT Device Shadow
Failure events -> failure-handler Lambda -> TaskTable + DLQ
DLQ replay -> dlq-replay Lambda -> EventBridge
Ops timer -> ops-agent Lambda -> OpsRecommendationTable
Ops timer -> reconciliation Lambda -> AuditEventTable
Ops timer -> timeout-sweeper Lambda -> TaskTable
CloudWatch <- logs, custom metrics, alarms
```

## Service Boundaries
- `telemetry-ingestion`: input validation, idempotency, robot state updates, metrics
- `task-api`: task CRUD and robot read APIs
- `scheduler`: eligibility filtering, scoring, conditional assignment, shadow updates
- `robot-command`: explicit operator commands
- `failure-handler`: classify retry vs quarantine
- `dlq-replay`: replay failed operational events
- `ops-agent`: periodic recommendations
- `reconciliation`: detect stale lease, heartbeat drift, and pending-task mismatch
- `timeout-sweeper`: fail timed-out tasks and emit recovery events
