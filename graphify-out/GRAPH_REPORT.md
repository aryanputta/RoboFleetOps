# Graph Report - .  (2026-05-07)

## Corpus Check
- 44 files · ~6,758 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 123 nodes · 138 edges · 27 communities detected
- Extraction: 73% EXTRACTED · 27% INFERRED · 0% AMBIGUOUS · INFERRED: 37 edges (avg confidence: 0.8)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- [[_COMMUNITY_Community 0|Community 0]]
- [[_COMMUNITY_Community 1|Community 1]]
- [[_COMMUNITY_Community 2|Community 2]]
- [[_COMMUNITY_Community 3|Community 3]]
- [[_COMMUNITY_Community 4|Community 4]]
- [[_COMMUNITY_Community 5|Community 5]]
- [[_COMMUNITY_Community 6|Community 6]]
- [[_COMMUNITY_Community 7|Community 7]]
- [[_COMMUNITY_Community 8|Community 8]]
- [[_COMMUNITY_Community 9|Community 9]]
- [[_COMMUNITY_Community 10|Community 10]]
- [[_COMMUNITY_Community 11|Community 11]]
- [[_COMMUNITY_Community 12|Community 12]]
- [[_COMMUNITY_Community 13|Community 13]]
- [[_COMMUNITY_Community 14|Community 14]]
- [[_COMMUNITY_Community 15|Community 15]]
- [[_COMMUNITY_Community 16|Community 16]]
- [[_COMMUNITY_Community 17|Community 17]]
- [[_COMMUNITY_Community 18|Community 18]]
- [[_COMMUNITY_Community 19|Community 19]]
- [[_COMMUNITY_Community 20|Community 20]]
- [[_COMMUNITY_Community 21|Community 21]]
- [[_COMMUNITY_Community 22|Community 22]]
- [[_COMMUNITY_Community 23|Community 23]]
- [[_COMMUNITY_Community 24|Community 24]]
- [[_COMMUNITY_Community 25|Community 25]]
- [[_COMMUNITY_Community 26|Community 26]]

## God Nodes (most connected - your core abstractions)
1. `handler()` - 42 edges
2. `TaskRepository` - 8 edges
3. `RobotRepository` - 7 edges
4. `assertTaskTransition()` - 4 edges
5. `isStaleTelemetry()` - 3 edges
6. `getRequiredEnv()` - 3 edges
7. `calculateRobotScore()` - 3 edges
8. `FleetOutbox` - 3 edges
9. `publishFleetEvent()` - 3 edges
10. `AuditEventRepository` - 3 edges

## Surprising Connections (you probably didn't know these)
- `handler()` --calls--> `isDuplicateTelemetry()`  [INFERRED]
  services/failure-handler/handler.ts → packages/core/idempotency.ts
- `handler()` --calls--> `nowIso()`  [INFERRED]
  services/failure-handler/handler.ts → packages/core/time.ts
- `handler()` --calls--> `updateRobotDesiredState()`  [INFERRED]
  services/failure-handler/handler.ts → packages/iot/shadowClient.ts
- `handler()` --calls--> `countOfflineRobots()`  [INFERRED]
  services/failure-handler/handler.ts → packages/core/invariants.ts
- `handler()` --calls--> `countLowBatteryRobots()`  [INFERRED]
  services/failure-handler/handler.ts → packages/core/invariants.ts

## Communities

### Community 0 - "Community 0"
Cohesion: 0.1
Nodes (13): chooseBestRobot(), handler(), mapCommand(), response(), toRobotState(), hashPayload(), countLowBatteryRobots(), countOfflineRobots() (+5 more)

### Community 1 - "Community 1"
Cohesion: 0.17
Nodes (4): AuditEventRepository, publishFleetEvent(), replayDlqMessage(), FleetOutbox

### Community 2 - "Community 2"
Cohesion: 0.31
Nodes (2): TaskRepository, assertTaskTransition()

### Community 3 - "Community 3"
Cohesion: 0.22
Nodes (2): RobotRepository, assertRobotTransition()

### Community 4 - "Community 4"
Cohesion: 0.33
Nodes (4): isDuplicateTelemetry(), isStaleTelemetry(), ageMs(), nowIso()

### Community 5 - "Community 5"
Cohesion: 0.4
Nodes (4): ConflictError, NotFoundError, RetryableError, ValidationError

### Community 6 - "Community 6"
Cohesion: 0.4
Nodes (3): getRequiredEnv(), classifyFailure(), sendToDlq()

### Community 7 - "Community 7"
Cohesion: 0.83
Nodes (3): calculateRobotScore(), distance(), normalizeDistanceScore()

### Community 8 - "Community 8"
Cohesion: 0.5
Nodes (1): ProcessedEventRepository

### Community 9 - "Community 9"
Cohesion: 0.67
Nodes (1): LambdaStack

### Community 10 - "Community 10"
Cohesion: 0.67
Nodes (1): DynamoDbStack

### Community 11 - "Community 11"
Cohesion: 0.67
Nodes (1): QueueStack

### Community 12 - "Community 12"
Cohesion: 0.67
Nodes (1): IotStack

### Community 13 - "Community 13"
Cohesion: 0.67
Nodes (1): MonitoringStack

### Community 14 - "Community 14"
Cohesion: 0.67
Nodes (1): ApiStack

### Community 15 - "Community 15"
Cohesion: 1.0
Nodes (2): emit(), main()

### Community 16 - "Community 16"
Cohesion: 1.0
Nodes (2): main(), write_csv()

### Community 17 - "Community 17"
Cohesion: 0.67
Nodes (1): updateRobotDesiredState()

### Community 18 - "Community 18"
Cohesion: 0.67
Nodes (1): SchedulerDecisionRepository

### Community 19 - "Community 19"
Cohesion: 0.67
Nodes (1): OpsRecommendationRepository

### Community 20 - "Community 20"
Cohesion: 1.0
Nodes (0): 

### Community 21 - "Community 21"
Cohesion: 1.0
Nodes (0): 

### Community 22 - "Community 22"
Cohesion: 1.0
Nodes (0): 

### Community 23 - "Community 23"
Cohesion: 1.0
Nodes (0): 

### Community 24 - "Community 24"
Cohesion: 1.0
Nodes (0): 

### Community 25 - "Community 25"
Cohesion: 1.0
Nodes (0): 

### Community 26 - "Community 26"
Cohesion: 1.0
Nodes (0): 

## Knowledge Gaps
- **4 isolated node(s):** `ValidationError`, `ConflictError`, `NotFoundError`, `RetryableError`
  These have ≤1 connection - possible missing edges or undocumented components.
- **Thin community `Community 20`** (2 nodes): `createLogger()`, `logger.ts`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 21`** (2 nodes): `isRobotEligible()`, `constraints.ts`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 22`** (1 nodes): `app.ts`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 23`** (1 nodes): `scoring.test.ts`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 24`** (1 nodes): `idempotency.test.ts`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 25`** (1 nodes): `transitions.test.ts`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 26`** (1 nodes): `types.ts`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `handler()` connect `Community 0` to `Community 1`, `Community 2`, `Community 3`, `Community 4`, `Community 6`, `Community 8`, `Community 17`, `Community 18`, `Community 19`?**
  _High betweenness centrality (0.398) - this node is a cross-community bridge._
- **Are the 27 inferred relationships involving `handler()` (e.g. with `.listAll()` and `.listPending()`) actually correct?**
  _`handler()` has 27 INFERRED edges - model-reasoned connections that need verification._
- **Are the 3 inferred relationships involving `assertTaskTransition()` (e.g. with `.assignTaskConditionally()` and `.markFailure()`) actually correct?**
  _`assertTaskTransition()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **Are the 2 inferred relationships involving `isStaleTelemetry()` (e.g. with `ageMs()` and `handler()`) actually correct?**
  _`isStaleTelemetry()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `ValidationError`, `ConflictError`, `NotFoundError` to the rest of the system?**
  _4 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.1 - nodes in this community are weakly interconnected._