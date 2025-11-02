from fastapi import APIRouter

from .users import userRouter
from .auth import authRouter

routes = APIRouter()

routes.include_router(authRouter)
routes.include_router(userRouter)


@routes.get("/")
def root_route():
    return {"ping": "ping"}


@routes.get("/health")
def health():
    from datetime import datetime

    return {"status": "ok", "time": datetime.utcnow().isoformat()}
