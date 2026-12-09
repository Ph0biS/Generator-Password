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
        "len": Setting.len,
        "col": Setting.col,
        "dif": Setting.dif,
        "hash": Setting.hash
    }