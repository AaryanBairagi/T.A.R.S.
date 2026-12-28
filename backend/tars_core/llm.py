"""The one place T.A.R.S. talks to LLMs.

Every LLM call in the backend goes through `complete()` or `complete_json()`,
so failover (Groq -> Gemini) and Langfuse tracing are set up once, here.
"""

from langfuse import Langfuse, observe
from llmfuse import AsyncFuseClient, as_async
from llmfuse.providers import AnthropicProvider, GeminiProvider, GroqProvider, OpenAIProvider
from pydantic import BaseModel

from tars_core.config import get_settings

settings = get_settings()

# Langfuse records every LLM call (prompt, reply, model, time taken) in its dashboard.
# With no Langfuse keys in .env, tracing is simply off and everything else still works.
langfuse = Langfuse(
    public_key=settings.langfuse_public_key,
    secret_key=settings.langfuse_secret_key,
    base_url=settings.langfuse_host,
    tracing_enabled=bool(settings.langfuse_public_key),
)

# Providers in priority order: Groq first (fast), Gemini as the backup.
# as_async() lets these providers run inside our async FastAPI code.
client = AsyncFuseClient(
    providers=[
        as_async(GroqProvider(model=settings.groq_model, api_key=settings.groq_api_key)),
        as_async(GeminiProvider(model=settings.gemini_model, api_key=settings.gemini_api_key)),
        as_async(AnthropicProvider(model=settings.anthropic_model, api_key=settings.anthropic_api_key)),
        as_async(OpenAIProvider(model=settings.openai_model, api_key=settings.openai_api_key)),
    ],
    timeout=30.0,  # the whole call, across every retry and provider, gives up after 30 s
)

# Which model each provider name stands for, so Langfuse shows the real model.
MODELS = {
            "groq": settings.groq_model, 
            "gemini": settings.gemini_model, 
            "anthropic" : settings.anthropic_model, 
            "openai" : settings.openai_model
        }


@observe(as_type="generation")
async def complete(prompt: str) -> str:
    """Send a prompt and return the reply text."""
    response = await client.complete(prompt)

    langfuse.update_current_generation(
        model=MODELS[response.provider],
        metadata={"provider": response.provider},
    )
    return response.text


@observe(as_type="generation")
async def complete_json(prompt: str, schema: type[BaseModel]) -> BaseModel:
    """Send a prompt that asks for JSON and return it as a checked Pydantic object.

    If the reply is not valid JSON, or does not match `schema`, llmfuse counts it
    as a failed attempt: it retries, then asks the next provider.
    """

    def validate(data: dict) -> None:
        schema.model_validate(data)  # raises ValidationError (a ValueError) if the shape is wrong

    data = await client.complete_json(prompt, validate=validate)
    return schema.model_validate(data)


if __name__ == "__main__":
    # Manual check, run from backend/:  python -m tars_core.llm
    import asyncio

    async def main() -> None:
        reply = await complete("Reply with exactly: T.A.R.S. is online")
        print(reply)
        langfuse.flush()  # send the trace now; a short script can exit before it is sent

    asyncio.run(main())