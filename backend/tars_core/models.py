from pydantic import BaseModel, Field


class ParsedPage(BaseModel):
    """One page of text, as a parser returns it."""

    document_id: str
    page: int | None = None
    text: str
    metadata: dict = Field(default_factory=dict)


class Chunk(BaseModel):
    """One searchable piece of a document, as every chunker returns it."""

    id: str
    document_id: str
    text: str
    page: int | None = None
    modality: str = "text"  # "text" | "table" | "image"
    metadata: dict = Field(default_factory=dict)


class ScoredChunk(BaseModel):
    """A chunk plus how well it matched a question, as every retriever returns it."""

    chunk: Chunk
    score: float


class OptionInfo(BaseModel):
    """One choice in the + menu."""

    name: str
    description: str