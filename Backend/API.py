from fastapi import FastAPI
from Model import Setting
from Script import col_pass


app=FastAPI()

@app.post("/generate")
def gen(settings:Setting):
    passwords=col_pass(settings.len,settings.low,settings.upp,settings.dig,settings.spec_sim,settings.col,settings.rep)
    return {"passwords":passwords}