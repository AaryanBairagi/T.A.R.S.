from contextlib import asynccontextmanager

from arq import create_pool
from arq.connections import RedisSettings
from fastapi import FastAPI

from app.routers import chat, credits, document, health, jobs, options, rags
from tars_core.config import get_settings

settings = get_settings()


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Runs once at startup (before `yield`) and once at shutdown (after it)."""
    app.state.queue = await create_pool(RedisSettings.from_dsn(settings.redis_url))
    yield
    await app.state.queue.aclose()


app = FastAPI(
    title="T.A.R.S. API",
    description="Tenant Aware Retrieval System: build cited RAG assistants from your own documents.",
    version="0.1.0",
    lifespan=lifespan,
)

app.include_router(health.router)
app.include_router(document.router)
app.include_router(options.router)
app.include_router(rags.router)
app.include_router(chat.router)
app.include_router(credits.router)
app.include_router(jobs.router)