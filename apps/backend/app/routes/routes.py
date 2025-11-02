from fastapi import APIRouter

routes = APIRouter()


@routes.get("/")
def root_route():
    return {"ping": "ping"}
