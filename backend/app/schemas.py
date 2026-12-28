"""Shapes of the JSON our API sends and receives.

FastAPI turns these into the OpenAPI spec at /docs, so the frontend can see
exactly what each endpoint expects and returns, even before it is built.
"""

from typing import Literal

from pydantic import BaseModel

RagStatus = Literal["pending", "processing", "ready", "failed"]


class RagCreate(BaseModel):
    """What the + menu sends to create a RAG. "auto" lets the planner choose."""

    name: str
    parser: str = "auto"
    chunker: str = "auto"
    retriever: str = "auto"


class RagOut(BaseModel):
    """A RAG as the frontend sees it."""

    id: str
    name: str
    status: RagStatus
    parser: str
    chunker: str
    retriever: str


class ChatRequest(BaseModel):
    question: str
    retriever: str | None = None  # None = use the RAG's own retriever


class Citation(BaseModel):
    chunk_id: str
    document_name: str
    page: int | None = None


class Balance(BaseModel):
    balance: int


class Price(BaseModel):
    """One row of the price list shown in the + menu."""

    stage: Literal["parser", "chunker", "retriever", "route"]
    option: str
    credits: int
    unit: Literal["per_50_pages", "per_question"]