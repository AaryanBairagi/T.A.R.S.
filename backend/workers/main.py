"""The background worker. Run from backend/:  arq workers.main.WorkerSettings"""

from arq.connections import RedisSettings

from tars_core.config import get_settings


async def ping(ctx: dict, message: str) -> str:
    """Test job. The real one, ingesting a document, comes in Issue 6."""
    return f"pong: {message}"


class WorkerSettings:
    """ARQ reads this class to know which jobs exist and where Redis is."""

    functions = [ping]
    redis_settings = RedisSettings.from_dsn(get_settings().redis_url)