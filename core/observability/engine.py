import time
from typing import Dict

class ObservabilityEngine:
    """Tracks flow logs, latency, and connection success metrics."""
    
    def __init__(self):
        self.flow_logs = []
        self.metrics = {
            "total_connections": 0,
            "failed_connections": 0,
            "private_link_coverage": 100.0
        }

    def log_connection(self, source: str, destination: str, status: str, latency_ms: float):
        entry = {
            "timestamp": time.time(),
            "source": source,
            "destination": destination,
            "status": status,
            "latency": latency_ms
        }
        self.flow_logs.append(entry)
        self.metrics["total_connections"] += 1
        if status != "ALLOWED":
            self.metrics["failed_connections"] += 1

    def get_summary(self) -> Dict:
        return self.metrics
