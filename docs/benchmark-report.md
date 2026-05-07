# Benchmark Report

## Setup
- Simulator-generated telemetry scenarios
- Fleet sizes: 10 and 50 in the seeded baseline
- Metrics exported to CSV in `benchmarks/results`

## Metrics Collected
- Scheduler latency
- Fleet utilization
- Failure recovery rate
- Estimated cost per 10,000 telemetry events
- Duplicate telemetry rejection rate
- Scheduler conflict count
- Reconciliation finding count

## Current State
The benchmark harness is wired and reproducible. Real AWS-backed numbers should replace the seeded local baseline after deployment.
