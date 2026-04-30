import sys
import argparse
from core.connectivity.engine import ConnectivityEngine

def run_simulation(fqdn: str):
    engine = ConnectivityEngine()
    
    # Mock existing links
    engine.register_endpoint("srv-pay", "payments.internal.com", "10.0.1.52")
    engine.register_endpoint("srv-usr", "users-db.internal.com", "10.0.2.14")
    
    print(f"--- Private Connectivity Simulation ---")
    print(f"Resolving: {fqdn}")
    
    ip = engine.resolve_dns(fqdn)
    if ip:
        print(f"[SUCCESS] Private link found at {ip}")
    else:
        print(f"[FAILED] No private link for {fqdn}. WARNING: Traffic may leak to public internet!")

if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--name", default="payments.internal.com")
    args = parser.parse_args()
    run_simulation(args.name)
