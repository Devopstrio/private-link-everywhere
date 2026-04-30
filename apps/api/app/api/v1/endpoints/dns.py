from fastapi import APIRouter
router = APIRouter()
@router.get('/resolve')
def resolve_dns(name: str):
    return {'name': name, 'ip': '10.0.1.50', 'zone': 'internal.enterprise.com'}
