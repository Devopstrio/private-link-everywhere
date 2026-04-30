from fastapi import APIRouter
from app.api.v1.endpoints import (
    auth, service, connect, policy, dns, metrics
)

api_router = APIRouter()
api_router.include_router(auth.router, prefix="/auth", tags=["auth"])
api_router.include_router(service.router, prefix="/service", tags=["service"])
api_router.include_router(connect.router, prefix="/connect", tags=["connect"])
api_router.include_router(policy.router, prefix="/policy", tags=["policy"])
api_router.include_router(dns.router, prefix="/dns", tags=["dns"])
api_router.include_router(metrics.router, prefix="/metrics", tags=["metrics"])
