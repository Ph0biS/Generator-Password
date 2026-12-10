from fastapi import FastAPI
from pydantic import BaseModel

app=FastAPI()

class Setting(BaseModel):
    len:int
    col:int
    dif:int
    hash: bool


@app.post("/test")
def gen(settings:Setting):
    return {
        "len": settings.len,
        "col": settings.col,
        "dif": settings.dif,
        "hash": settings.hash
    }