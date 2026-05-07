export const robotStatuses = [
  "IDLE",
  "ASSIGNED",
  "MOVING",
  "PICKING",
  "DELIVERING",
  "CHARGING",
  "LOW_BATTERY",
  "FAILED",
  "OFFLINE",
  "MAINTENANCE",
  "EMERGENCY_STOPPED",
] as const;

export const taskStatuses = [
  "PENDING",
  "ASSIGNED",
  "IN_PROGRESS",
  "COMPLETED",
  "FAILED",
  "TIMED_OUT",
  "CANCELLED",
  "RETRYING",
  "QUARANTINED",
] as const;

export type RobotStatus = (typeof robotStatuses)[number];
export type TaskStatus = (typeof taskStatuses)[number];

export interface RobotState {
  robotId: string;
  status: RobotStatus;
  batteryPercent: number;
  x: number;
  y: number;
  zone: string;
  healthScore: number;
  currentTaskId?: string;
  isPaused?: boolean;
  isEmergencyStopped?: boolean;
  lastHeartbeatAt?: string;
  leaseExpiresAt?: string;
  reportedStateVersion: number;
  lastSequenceNumber: number;
  updatedAt: string;
  version: number;
}

export interface RobotTelemetry {
  eventId: string;
  robotId: string;
  timestamp: string;
  batteryPercent: number;
  x: number;
  y: number;
  zone: string;
  status: RobotStatus;
  currentTaskId?: string;
  velocity: number;
  temperature: number;
  networkRssi: number;
  errorCode?: string;
  sequenceNumber: number;
  reportedStateVersion: number;
}

export interface RobotTask {
  taskId: string;
  eventId: string;
  taskType: string;
  priority: number;
  sourceLocation: string;
  destinationLocation: string;
  requiredBatteryPercent: number;
  zone: string;
  status: TaskStatus;
  assignedRobotId?: string;
  createdAt: string;
  updatedAt: string;
  startedAt?: string;
  completedAt?: string;
  retryCount: number;
  timeoutAt?: string;
  failureReason?: string;
}

export interface SchedulerDecision {
  decisionId: string;
  taskId: string;
  selectedRobotId: string;
  candidateRobots: string[];
  scoreBreakdown: Record<string, number>;
  batteryScore: number;
  distanceScore: number;
  healthScore: number;
  availabilityScore: number;
  zoneScore: number;
  finalScore: number;
  decisionLatencyMs: number;
  createdAt: string;
}

export interface OpsRecommendation {
  recommendationId: string;
  severity: "LOW" | "MEDIUM" | "HIGH";
  category: "QUEUE" | "ROBOT" | "FAILURE" | "COST" | "LATENCY";
  summary: string;
  action: string;
  createdAt: string;
}

export interface RobotCommand {
  commandType: "PAUSE" | "RESUME" | "EMERGENCY_STOP" | "SEND_TO_CHARGE";
  reason: string;
}

export interface FailureEvent {
  eventId: string;
  type:
    | "ROBOT_OFFLINE"
    | "LOW_BATTERY"
    | "TASK_TIMEOUT"
    | "TASK_FAILED"
    | "IOT_SHADOW_UPDATE_FAILED"
    | "CONDITIONAL_ASSIGNMENT_CONFLICT";
  taskId?: string;
  robotId?: string;
  reason: string;
  retryable: boolean;
  createdAt: string;
  context: Record<string, unknown>;
}

export interface ProcessedEvent {
  dedupeKey: string;
  eventId: string;
  aggregateId: string;
  eventType: string;
  createdAt: string;
  expiresAt: string;
  payloadHash?: string;
}

export interface AuditEvent {
  auditId: string;
  eventId: string;
  aggregateId: string;
  aggregateType: "ROBOT" | "TASK" | "SYSTEM";
  eventType: string;
  payload: Record<string, unknown>;
  createdAt: string;
}

export interface ReconciliationFinding {
  robotId: string;
  findingType: "STATE_DRIFT" | "OFFLINE" | "LEASE_EXPIRED" | "TASK_MISMATCH";
  severity: "LOW" | "MEDIUM" | "HIGH";
  summary: string;
  repairAction: string;
  createdAt: string;
}

export interface MetricEvent {
  metricName: string;
  value: number;
  unit:
    | "Count"
    | "Milliseconds"
    | "Percent"
    | "Seconds"
    | "None";
  dimensions?: Record<string, string>;
}

export interface TelemetryEnvelope {
  topic: string;
  payload: string;
}
