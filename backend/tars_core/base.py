from abc import ABC, abstractmethod
from typing import ClassVar

from tars_core.models import Chunk, ParsedPage, ScoredChunk


class Parser(ABC):
    """Turns an uploaded file into pages of text."""

    name: ClassVar[str]
    description: ClassVar[str]

    @abstractmethod
    async def parse(self, data: bytes, *, document_id: str, filename: str) -> list[ParsedPage]:
        """Read the raw file bytes and return its pages, in order, with page numbers."""


class Chunker(ABC):
    """Splits pages into chunks."""

    name: ClassVar[str]
    description: ClassVar[str]

    @abstractmethod
    async def chunk(self, pages: list[ParsedPage]) -> list[Chunk]:
        """Return the chunks of all pages. A chunk never spans two pages or two files."""


class Retriever(ABC):
    """Finds the chunks that best answer a question."""

    name: ClassVar[str]
    description: ClassVar[str]

    @abstractmethod
    async def index(self, chunks: list[Chunk]) -> None:
        """Prepare to search these chunks (build BM25 tables, embed vectors, ...)."""

    @abstractmethod
    async def retrieve(self, query: str, k: int = 6) -> list[ScoredChunk]:
        """Return up to k chunks, best first."""