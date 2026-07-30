# RoboFleetOps

Cloud-native robotics fleet control plane for warehouse robot operations on AWS.

## Problem Statement
Robot fleets fail when desired task state diverges from reported robot state under duplicate telemetry, stale events, disconnects, and assignment races. RoboFleetOps focuses on the backend service layer that keeps task ownership and fleet state correct.

## AWS Services
- AWS Lambda
- Amazon DynamoDB
- Amazon SQS
- Amazon EventBridge
- Amazon API Gateway
- AWS IoT Core
- AWS IoT Device Shadows
- Amazon CloudWatch
- AWS CDK

## Architecture

```mermaid
flowchart LR
  sim[Robot simulator] --> iot[AWS IoT Core]
  iot --> telemetry[telemetry-ingestion Lambda]
  telemetry --> robots[(RobotStateTable)]
  telemetry --> dedupe[(ProcessedEventTable)]
  telemetry --> audit[(AuditEventTable)]

  operator[Operator API] --> api[API Gateway]
  api --> taskapi[task-api Lambda]
  taskapi --> tasks[(TaskTable)]
  taskapi --> queue[SQS task queue]

  queue --> scheduler[scheduler Lambda]
  scheduler --> tasks
  scheduler --> decisions[(SchedulerDecisionTable)]
  scheduler --> shadows[IoT Device Shadows]

  dlq[DLQ] --> replay[dlq-replay Lambda]
  replay --> events[EventBridge]
  events --> failure[failure-handler Lambda]
  failure --> tasks

  timer[EventBridge schedules] --> reconcile[reconciliation Lambda]
  timer --> sweeper[timeout-sweeper Lambda]
  timer --> ops[ops-agent Lambda]
  reconcile --> audit
  sweeper --> tasks
  ops --> recs[(OpsRecommendationTable)]

  cloudwatch[CloudWatch metrics and alarms] -.-> telemetry
  cloudwatch -.-> scheduler
  cloudwatch -.-> failure
```

## CI/CD

GitHub Actions verifies the deployment surface before any AWS deploy:

- install dependencies with `npm ci`
- compile TypeScript with `npm run build`
- run Jest unit tests with `npm test`
- synthesize CDK with `npm run cdk:synth`

This intentionally stops at synthesis. Deployment should be added only after
account, IAM role, environment naming, and rollback rules are documented.

## Amazon-Style Hardening
- processed-event dedupe table for telemetry and replay safety
- explicit robot and task transition guards
- audit event log plus outbox-style publication
- scheduler lease claiming to prevent double assignment
- reconciliation service for drift, stale leases, and task mismatch
- timeout sweeper for stuck tasks
- DLQ replay with audit trail
- cell-level engineering model for local zone failure handling
- agentic ops recommendation service for queue, robot, and cell actions

## Repo Layout
- `infra/`: CDK stacks
- `services/`: Lambda handlers
- `packages/`: shared core, repositories, scheduler, IoT, events
- `simulator/`: telemetry generator
- `tests/`: unit and future integration coverage
- `benchmarks/`: local benchmark harness and CSV outputs
- `docs/`: PRFAQ, architecture, data model, runbook, benchmark report, cell-engineering notes

## Local Setup
```bash
npm install
npm run build
npm test
python3 benchmarks/run_benchmark.py
```

## Deploy
```bash
npm install
npm run cdk:synth
```

## Core APIs
- `POST /tasks`
- `GET /tasks`
- `GET /tasks/{taskId}`
- `GET /robots/{robotId}`
- `POST /robots/{robotId}/pause`
- `POST /robots/{robotId}/resume`
- `POST /robots/{robotId}/emergency-stop`
- `POST /robots/{robotId}/send-to-charge`

## High-Signal Patterns
- conditional DynamoDB writes
- optimistic state transitions
- replay-safe idempotency
- event audit trail
- invariant metrics and alarms

## Resume Bullets
- Built RoboFleetOps, an AWS-native robotics fleet control plane with Lambda, DynamoDB, SQS, EventBridge, IoT Core, Device Shadows, and CDK to keep warehouse task assignment correct under duplicate telemetry and assignment races.
- Implemented idempotent telemetry ingestion, conditional DynamoDB task assignment, scheduler decision logging, and DLQ replay workflows to model failure recovery and service correctness.
- Benchmarked scheduler latency, fleet utilization, and failure recovery with reproducible simulator-driven scenarios and CSV artifacts for operational review.
