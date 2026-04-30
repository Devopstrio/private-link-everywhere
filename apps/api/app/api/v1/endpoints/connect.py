from fastapi import APIRouter
router = APIRouter()
@router.get('/')
def get_connect():
    return {'status': 'ok', 'component': 'connect'}
