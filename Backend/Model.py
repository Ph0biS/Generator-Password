from pydantic import BaseModel, Field
class Setting(BaseModel):
    len:int = Field(ge=4,le=128)
    col:int = Field(ge=1,le=250)
    low:bool = True
    upp:bool = False
    dig:bool = False
    spec_sim:bool = False
    rep:bool = False