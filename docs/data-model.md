# Data Model

## RobotStateTable
- PK: `robotId`
- GSI: `zone-status-index`
- Access patterns:
  - get robot by id
  - list idle robots in zone
  - update only if sequence number moves forward

## TaskTable
- PK: `taskId`
- GSI: `status-createdAt-index`
- Access patterns:
  - create task
  - list pending tasks by age
  - assign only if status is still `PENDING`

## SchedulerDecisionTable
- PK: `decisionId`
- Access patterns:
  - audit assignment rationale
  - debug scoring and latency

## OpsRecommendationTable
- PK: `recommendationId`
- Access patterns:
  - surface periodic operational guidance

## ProcessedEventTable
- PK: `dedupeKey`
- Access patterns:
  - reject duplicate telemetry and replayed operational work

## AuditEventTable
- PK: `auditId`
- GSI: `aggregateId-createdAt-index`
- Access patterns:
  - inspect all state-changing events for a robot or task
  - support incident review and replay context
