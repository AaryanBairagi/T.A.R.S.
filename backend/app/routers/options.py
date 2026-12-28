from fastapi import APIRouter
from pydantic import BaseModel
from tars_core.registry import list_options

from tars_core.models import OptionInfo

router = APIRouter(prefix="/options", tags=["options"])


class Options(BaseModel):
    parsers: list[OptionInfo]
    chunkers: list[OptionInfo]
    retrievers: list[OptionInfo]


@router.get("", response_model=Options)
async def get_options() -> Options:
    """Everything the + menu can offer. Credit prices are added in Issue 5."""
    return Options(**list_options())