# Graph Report - .  (2026-07-29)

## Corpus Check
- 53 files · ~1,122,708 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 766 nodes · 4428 edges · 32 communities detected
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 76 edges (avg confidence: 0.8)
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
- [[_COMMUNITY_Community 27|Community 27]]
- [[_COMMUNITY_Community 28|Community 28]]
- [[_COMMUNITY_Community 29|Community 29]]
- [[_COMMUNITY_Community 30|Community 30]]
- [[_COMMUNITY_Community 31|Community 31]]

## God Nodes (most connected - your core abstractions)
1. `handler()` - 62 edges
2. `parse()` - 37 edges
3. `_addCheck()` - 33 edges
4. `create()` - 25 edges
5. `decode()` - 23 edges
6. `toString()` - 23 edges
7. `__importDefault()` - 16 edges
8. `createPaginator()` - 15 edges
9. `alloc()` - 15 edges
10. `decodeCount()` - 15 edges

## Surprising Connections (you probably didn't know these)
- `emit()` --calls--> `max()`  [INFERRED]
  simulator/robot-simulator.py → cdk.out/asset.a2504fcd786ca91ff9fb2b1af8e9babf8417a792b2c71b9e0f7a390969264604/index.js
- `countOfflineRobots()` --calls--> `handler()`  [INFERRED]
  packages/core/invariants.ts → services/failure-handler/handler.ts
- `countLowBatteryRobots()` --calls--> `handler()`  [INFERRED]
  packages/core/invariants.ts → services/failure-handler/handler.ts
- `fleetUtilizationPercent()` --calls--> `handler()`  [INFERRED]
  packages/core/invariants.ts → services/failure-handler/handler.ts
- `taskBacklog()` --calls--> `handler()`  [INFERRED]
  packages/core/invariants.ts → services/failure-handler/handler.ts

## Communities

### Community 0 - "Community 0"
Cohesion: 0.04
Nodes (179): bindCallerConfig(), __classPrivateFieldSet(), constructor(), convertHttpAuthSchemesToMap(), createAwsAuthSigv4HttpAuthOption2(), createAwsAuthSigv4HttpAuthOption3(), createAwsAuthSigv4HttpAuthOption4(), createSmithyApiNoAuthHttpAuthOption() (+171 more)

### Community 1 - "Community 1"
Cohesion: 0.03
Nodes (62): chooseBestRobot(), AuditEventRepository, getRequiredEnv(), publishFleetEvent(), classifyFailure(), handler(), mapCommand(), replayDlqMessage() (+54 more)

### Community 2 - "Community 2"
Cohesion: 0.04
Nodes (87): __addDisposableResource(), __asyncDelegator(), __awaiter(), createAwsAuthSigv4aHttpAuthOption(), determineTimestampFormat(), __exportStar(), __importStar(), __makeTemplateObject() (+79 more)

### Community 3 - "Community 3"
Cohesion: 0.04
Nodes (94): __await(), __classPrivateFieldIn(), createAwsAuthSigv4HttpAuthOption(), createSmithyApiNoAuthHttpAuthOption3(), createSmithyApiNoAuthHttpAuthOption4(), __decorate(), listByAggregate(), "node_modules/@aws-sdk/client-cloudwatch/dist-cjs/auth/httpAuthSchemeProvider.js"() (+86 more)

### Community 4 - "Community 4"
Cohesion: 0.02
Nodes (20): flatten(), formErrors(), "node_modules/@aws-sdk/client-dynamodb/dist-cjs/auth/httpAuthSchemeProvider.js"(), "node_modules/@aws-sdk/client-eventbridge/dist-cjs/endpoint/endpointResolver.js"(), "node_modules/@aws-sdk/core/dist-es/submodules/httpAuthSchemes/aws_sdk/resolveAwsSdkSigV4Config.js"(), "node_modules/@aws-sdk/core/dist-es/submodules/protocols/json/AwsRestJsonProtocol.js"(), "node_modules/@aws-sdk/core/dist-es/submodules/protocols/json/parseJsonBody.js"(), "node_modules/@aws-sdk/core/dist-es/submodules/protocols/query/QuerySerializerSettings.js"() (+12 more)

### Community 5 - "Community 5"
Cohesion: 0.07
Nodes (38): _addCheck(), base64(), base64url(), cidr(), cuid(), cuid2(), date(), datetime() (+30 more)

### Community 6 - "Community 6"
Cohesion: 0.08
Nodes (30): addIssueToContext(), assertNever(), datetimeRegex(), dirty(), endsWith(), extendedEncodeURIComponent(), floatSafeRemainder(), _getCached() (+22 more)

### Community 7 - "Community 7"
Cohesion: 0.12
Nodes (23): alloc(), array(), bytesToFloat16(), bytesToUtf8(), castBigInt(), decode(), decodeCount(), decodeList() (+15 more)

### Community 8 - "Community 8"
Cohesion: 0.1
Nodes (21): and(), args(), __asyncGenerator(), create(), custom(), deepPartial(), deepPartialify(), exclude() (+13 more)

### Community 9 - "Community 9"
Cohesion: 0.17
Nodes (12): isNullable(), isOptional(), "node_modules/@aws-sdk/middleware-sdk-s3/dist-cjs/index.js"(), "node_modules/@smithy/signature-v4/dist-cjs/index.js"(), "node_modules/@smithy/util-hex-encoding/dist-cjs/index.js"(), _parseAsync(), _parseSync(), __rewriteRelativeImportExtension() (+4 more)

### Community 10 - "Community 10"
Cohesion: 0.32
Nodes (6): path(), range(), emit(), main(), main(), write_csv()

### Community 11 - "Community 11"
Cohesion: 0.25
Nodes (8): __importDefault(), "node_modules/@aws-sdk/client-cloudwatch/dist-cjs/runtimeConfig.js"(), "node_modules/@aws-sdk/client-dynamodb/dist-cjs/runtimeConfig.js"(), "node_modules/@aws-sdk/client-eventbridge/dist-cjs/runtimeConfig.js"(), "node_modules/@aws-sdk/client-iot-data-plane/dist-cjs/runtimeConfig.js"(), "node_modules/@aws-sdk/client-sqs/dist-cjs/runtimeConfig.js"(), "node_modules/@aws-sdk/credential-provider-http/dist-cjs/fromHttp/fromHttp.js"(), "node_modules/@smithy/uuid/dist-cjs/randomUUID.js"()

### Community 12 - "Community 12"
Cohesion: 0.29
Nodes (7): brand(), catch(), createZodEnum(), default(), keyof(), processCreateParams(), transform()

### Community 13 - "Community 13"
Cohesion: 0.4
Nodes (4): ConflictError, NotFoundError, RetryableError, ValidationError

### Community 14 - "Community 14"
Cohesion: 0.83
Nodes (3): calculateRobotScore(), distance(), normalizeDistanceScore()

### Community 15 - "Community 15"
Cohesion: 0.5
Nodes (4): encode(), encodeHeader(), ensureSpace(), resize()

### Community 16 - "Community 16"
Cohesion: 0.67
Nodes (1): LambdaStack

### Community 17 - "Community 17"
Cohesion: 0.67
Nodes (1): DynamoDbStack

### Community 18 - "Community 18"
Cohesion: 0.67
Nodes (1): QueueStack

### Community 19 - "Community 19"
Cohesion: 0.67
Nodes (1): IotStack

### Community 20 - "Community 20"
Cohesion: 0.67
Nodes (1): MonitoringStack

### Community 21 - "Community 21"
Cohesion: 0.67
Nodes (1): ApiStack

### Community 22 - "Community 22"
Cohesion: 0.67
Nodes (2): log(), createLogger()

### Community 23 - "Community 23"
Cohesion: 1.0
Nodes (0): 

### Community 24 - "Community 24"
Cohesion: 1.0
Nodes (2): refinement(), _regex()

### Community 25 - "Community 25"
Cohesion: 1.0
Nodes (2): __asyncValues(), __values()

### Community 26 - "Community 26"
Cohesion: 1.0
Nodes (2): __read(), __spread()

### Community 27 - "Community 27"
Cohesion: 1.0
Nodes (0): 

### Community 28 - "Community 28"
Cohesion: 1.0
Nodes (0): 

### Community 29 - "Community 29"
Cohesion: 1.0
Nodes (0): 

### Community 30 - "Community 30"
Cohesion: 1.0
Nodes (0): 

### Community 31 - "Community 31"
Cohesion: 1.0
Nodes (0): 

## Knowledge Gaps
- **4 isolated node(s):** `ValidationError`, `ConflictError`, `NotFoundError`, `RetryableError`
  These have ≤1 connection - possible missing edges or undocumented components.
- **Thin community `Community 23`** (2 nodes): `isRobotEligible()`, `constraints.ts`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 24`** (2 nodes): `refinement()`, `_regex()`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 25`** (2 nodes): `__asyncValues()`, `__values()`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 26`** (2 nodes): `__read()`, `__spread()`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 27`** (1 nodes): `app.ts`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 28`** (1 nodes): `scoring.test.ts`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 29`** (1 nodes): `idempotency.test.ts`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 30`** (1 nodes): `transitions.test.ts`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 31`** (1 nodes): `types.ts`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `handler()` connect `Community 1` to `Community 8`, `Community 12`, `Community 6`?**
  _High betweenness centrality (0.155) - this node is a cross-community bridge._
- **Why does `publish()` connect `Community 1` to `Community 0`, `Community 2`, `Community 3`, `Community 4`?**
  _High betweenness centrality (0.024) - this node is a cross-community bridge._
- **Why does `create()` connect `Community 8` to `Community 0`, `Community 1`, `Community 2`, `Community 3`, `Community 4`, `Community 7`, `Community 12`?**
  _High betweenness centrality (0.017) - this node is a cross-community bridge._
- **Are the 47 inferred relationships involving `handler()` (e.g. with `catch()` and `listAll()`) actually correct?**
  _`handler()` has 47 INFERRED edges - model-reasoned connections that need verification._
- **Are the 3 inferred relationships involving `parse()` (e.g. with `parseTelemetry()` and `handler()`) actually correct?**
  _`parse()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **What connects `ValidationError`, `ConflictError`, `NotFoundError` to the rest of the system?**
  _4 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.04 - nodes in this community are weakly interconnected._