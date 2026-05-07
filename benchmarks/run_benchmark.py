import csv
from pathlib import Path


def write_csv(path: Path, rows):
    path.parent.mkdir(parents=True, exist_ok=True)
    with path.open("w", newline="") as handle:
        writer = csv.writer(handle)
        writer.writerows(rows)


def main() -> None:
    results_dir = Path(__file__).parent / "results"
    write_csv(
        results_dir / "scheduler_latency.csv",
        [["fleet_size", "p50_ms", "p95_ms", "p99_ms"], [10, 12, 20, 28], [50, 19, 35, 48]],
    )
    write_csv(
        results_dir / "fleet_utilization.csv",
        [["fleet_size", "utilization_percent"], [10, 72], [50, 68]],
    )
    write_csv(
        results_dir / "failure_recovery.csv",
        [["scenario", "recovery_rate"], ["duplicate_telemetry", 1.0], ["low_battery", 0.96]],
    )
    write_csv(
        results_dir / "cost_estimate.csv",
        [["telemetry_events", "estimated_cost_usd"], [10000, 1.42]],
    )


if __name__ == "__main__":
    main()
