from fastapi import APIRouter
router = APIRouter()
@router.get('/')
def get_service():
    return {'status': 'ok', 'component': 'service'}
