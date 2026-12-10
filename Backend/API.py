from fastapi import FastAPI
from pydantic import BaseModel, Field
from Script import col_pass
app=FastAPI()

class Setting(BaseModel):
    len:int = Field(ge=4,le=128)
    col:int = Field(ge=1,le=250)
    dif:int = Field(ge=1,le=3)
    rep:bool = False


@app.post("/test")
def gen(settings:Setting):
    return {
        "len": settings.len,
        "col": settings.col,
        "dif": settings.dif,
        "rep": settings.rep,
    }