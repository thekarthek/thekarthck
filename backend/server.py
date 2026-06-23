from fastapi import FastAPI, APIRouter, HTTPException
from fastapi.responses import StreamingResponse
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
from dotenv import load_dotenv

from pydantic import BaseModel, EmailStr
from pathlib import Path
from typing import Optional
import uuid
import os

from emergentintegrations.llm.chat import (
    LlmChat,
    UserMessage,
    TextDelta,
    StreamDone,
)

# -----------------------------
# Config
# -----------------------------

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / ".env")

MONGO_URL = os.getenv("MONGO_URL")
DB_NAME = os.getenv("DB_NAME")
EMERGENT_LLM_KEY = os.getenv("EMERGENT_LLM_KEY")

client = AsyncIOMotorClient(MONGO_URL)
db = client[DB_NAME]

app = FastAPI(title="Karthik Portfolio API")
api = APIRouter(prefix="/api")

# -----------------------------
# Models
# -----------------------------


class Project(BaseModel):
    title: str
    description: str
    tags: list[str] = []


class ContactMessage(BaseModel):
    name: str
    email: EmailStr
    message: str


class Newsletter(BaseModel):
    email: EmailStr


class ChatRequest(BaseModel):
    session_id: str
    message: str


# -----------------------------
# Root
# -----------------------------


@api.get("/")
async def root():
    return {"status": "running", "message": "Portfolio API Live 🚀"}


# -----------------------------
# Projects
# -----------------------------


@api.get("/projects")
async def get_projects():
    projects = await db.projects.find({}, {"_id": 0}).to_list(100)
    return projects


@api.post("/projects")
async def create_project(project: Project):
    data = project.model_dump()
    data["id"] = str(uuid.uuid4())

    await db.projects.insert_one(data)
    return data


# -----------------------------
# Contact
# -----------------------------


@api.post("/contact")
async def send_message(contact: ContactMessage):
    data = contact.model_dump()
    data["id"] = str(uuid.uuid4())

    await db.contact_messages.insert_one(data)

    return {"success": True}


# -----------------------------
# Newsletter
# -----------------------------


@api.post("/newsletter")
async def subscribe(newsletter: Newsletter):
    existing = await db.newsletter.find_one(
        {"email": newsletter.email}
    )

    if existing:
        return {
            "success": True,
            "message": "Already subscribed",
        }

    await db.newsletter.insert_one(
        {
            "id": str(uuid.uuid4()),
            "email": newsletter.email,
        }
    )

    return {
        "success": True,
        "message": "Subscribed successfully",
    }


# -----------------------------
# AI Chat
# -----------------------------


SYSTEM_PROMPT = """
You are Karthik's AI assistant.

Karthik is:
- AI Engineer
- Full Stack Developer
- QA Automation Engineer

Answer portfolio questions.
Keep responses concise and friendly.
"""


@api.post("/chat/stream")
async def chat_stream(request: ChatRequest):

    if not EMERGENT_LLM_KEY:
        raise HTTPException(
            status_code=500,
            detail="Missing EMERGENT_LLM_KEY",
        )

    chat = (
        LlmChat(
            api_key=EMERGENT_LLM_KEY,
            session_id=request.session_id,
            system_message=SYSTEM_PROMPT,
        )
        .with_model("openai", "gpt-5.4-mini")
    )

    async def event_generator():
        try:
            async for event in chat.stream_message(
                UserMessage(text=request.message)
            ):
                if isinstance(event, TextDelta):
                    yield f"data: {event.content}\n\n"

                elif isinstance(event, StreamDone):
                    break

            yield "data: [DONE]\n\n"

        except Exception as e:
            yield f"data: ERROR: {str(e)}\n\n"

    return StreamingResponse(
        event_generator(),
        media_type="text/event-stream",
    )


# -----------------------------
# FastAPI Setup
# -----------------------------

app.include_router(api)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("shutdown")
async def shutdown_db():
    client.close()