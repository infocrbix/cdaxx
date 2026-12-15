from fastapi import APIRouter, HTTPException
from app.models import ChatRequest, ChatResponse, ClearRequest, HealthResponse
from app.services import router as query_router, memory
from app.config import get_settings

api_router = APIRouter()


@api_router.get("/health", response_model=HealthResponse)
async def health_check():
    return HealthResponse(status="ok", model=get_settings().gemini_model)


@api_router.post("/chat", response_model=ChatResponse)
async def chat(request: ChatRequest):
    try:
        return await query_router.route(
            session_id=request.session_id,
            message=request.message,
        )
    except RuntimeError as exc:
        raise HTTPException(status_code=503, detail=str(exc))
    except Exception:
        raise HTTPException(
            status_code=500,
            detail="An unexpected error occurred. Please try again.",
        )


@api_router.post("/clear")
async def clear_chat(request: ClearRequest):
    memory.clear_session(request.session_id)
    return {"status": "cleared", "session_id": request.session_id}
