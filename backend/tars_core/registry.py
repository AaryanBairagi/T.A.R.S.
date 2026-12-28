"""One place that knows every parser, chunker and retriever by name.

A class joins the registry with a decorator:

    @register_chunker
    class RecursiveChunker(Chunker):
        name = "recursive"
        ...

and the rest of the app asks for it by name:

    chunker = get_chunker("recursive")
"""

from tars_core.base import Chunker, Parser, Retriever
from tars_core.models import OptionInfo


class Registry[T]:
    """A name -> class lookup table for one kind of component.

    T is a placeholder: Registry[Chunker] only holds chunker classes.
    """

    def __init__(self, kind: str) -> None:
        self.kind = kind
        self._classes: dict[str, type[T]] = {}

    def register(self, cls: type[T]) -> type[T]:
        """Decorator: add a class under its `name`. Returns the class unchanged."""
        if cls.name in self._classes:
            raise ValueError(f"{self.kind} '{cls.name}' is registered twice")
        self._classes[cls.name] = cls
        return cls

    def get(self, name: str) -> T:
        """Return a new instance of the class registered under `name`."""
        if name not in self._classes:
            available = ", ".join(sorted(self._classes)) or "none yet"
            raise ValueError(f"Unknown {self.kind} '{name}'. Available: {available}")
        return self._classes[name]()

    def options(self) -> list[OptionInfo]:
        """Name and description of every registered class, for the + menu."""
        return [OptionInfo(name=cls.name, description=cls.description) for cls in self._classes.values()]


parsers: Registry[Parser] = Registry("parser")
chunkers: Registry[Chunker] = Registry("chunker")
retrievers: Registry[Retriever] = Registry("retriever")

# Short names the rest of the code uses.
register_parser = parsers.register
register_chunker = chunkers.register
register_retriever = retrievers.register


def get_parser(name: str) -> Parser:
    return parsers.get(name)


def get_chunker(name: str) -> Chunker:
    return chunkers.get(name)


def get_retriever(name: str) -> Retriever:
    return retrievers.get(name)


def list_options() -> dict[str, list[OptionInfo]]:
    """Everything the + menu can offer, grouped by kind."""
    return {
        "parsers": parsers.options(),
        "chunkers": chunkers.options(),
        "retrievers": retrievers.options(),
    }