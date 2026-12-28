import asyncio
import json

from fastapi import APIRouter
from fastapi.responses import StreamingResponse

from app.schemas import ChatRequest, Citation

router = APIRouter(prefix="/rags", tags=["chat"])


def sse(event: str, data: dict | list) -> str:
    """Format one Server-Sent Event: an `event:` line, a `data:` line, then a blank line."""
    return f"event: {event}\ndata: {json.dumps(data)}\n\n"


@router.post("/{rag_id}/chat")
async def chat(rag_id: str, body: ChatRequest) -> StreamingResponse:
    """Stream an answer as Server-Sent Events.

    Events, in this order:
    - `token`: {"text": "..."}, one piece of the answer (many of these)
    - `citations`: [{"chunk_id": "...", "document_name": "...", "page": 1}]
    - `done`: {"credits_used": 1}

    For now it streams a fixed placeholder answer, so the chat UI can be built
    before retrieval exists (Issue 8).
    """

    async def events():
        for word in "This is a placeholder answer from T.A.R.S.".split():
            yield sse("token", {"text": word + " "})
            await asyncio.sleep(0.1)  # pretend the LLM is still writing

        citation = Citation(chunk_id="demo-1", document_name="demo.pdf", page=1)
        yield sse("citations", [citation.model_dump()])
        yield sse("done", {"credits_used": 0})

    return StreamingResponse(
        events(),
        media_type="text/event-stream",
        headers={"Cache-Control": "no-cache, no-transform"},
    )