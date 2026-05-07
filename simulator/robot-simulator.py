import argparse
import json
import random
import time
import uuid
from pathlib import Path


def emit(robot_id: str, zone: str, sequence_number: int) -> dict:
    return {
        "eventId": str(uuid.uuid4()),
        "robotId": robot_id,
        "timestamp": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
        "batteryPercent": max(5, 100 - sequence_number % 60),
        "x": random.randint(0, 100),
        "y": random.randint(0, 100),
        "zone": zone,
        "status": "IDLE" if sequence_number % 8 else "LOW_BATTERY",
        "currentTaskId": None,
        "velocity": round(random.random() * 1.5, 2),
        "temperature": 30 + random.random() * 10,
        "networkRssi": -40 - random.randint(0, 30),
        "errorCode": None,
        "sequenceNumber": sequence_number,
        "reportedStateVersion": sequence_number,
    }


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--scenario", required=True)
    args = parser.parse_args()
    scenario = json.loads(Path(args.scenario).read_text())

    for robot in scenario["robots"]:
      for sequence_number in range(1, scenario["messagesPerRobot"] + 1):
        print(json.dumps(emit(robot["robotId"], robot["zone"], sequence_number)))


if __name__ == "__main__":
    main()
