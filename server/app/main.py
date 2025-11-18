from datetime import datetime
from typing import Annotated

from fastapi import Depends, FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from sqlmodel import Session, select

from . import auth
from .auth import create_user, get_current_active_user, login_for_access_token
from .config import get_settings
from .database import get_session, init_db
from .generator import generate_brief_content
from .models import (
    Brief,
    BriefCreate,
    BriefPreview,
    BriefRead,
    BriefUpdate,
    User,
    UserCreate,
    UserLogin,
    UserRead,
)

settings = get_settings()

app = FastAPI(title=settings.app_name)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("startup")
def on_startup() -> None:
    init_db()


@app.post("/auth/register", response_model=UserRead, status_code=status.HTTP_201_CREATED)
def register_user(user_in: UserCreate, session: Annotated[Session, Depends(get_session)]) -> UserRead:
    user = create_user(session, user_in)
    return UserRead.model_validate(user)


@app.post("/auth/token")
async def login_token(token: Annotated[auth.Token, Depends(login_for_access_token)]) -> auth.Token:
    return token


@app.post("/auth/login", response_model=auth.Token)
def login(user_in: UserLogin, session: Annotated[Session, Depends(get_session)]) -> auth.Token:
    user = auth.authenticate_user(session, user_in.email, user_in.password)
    if not user:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Credenciais inválidas")
    token = auth.create_access_token({"sub": user.email})
    return auth.Token(access_token=token, token_type="bearer")


@app.get("/users/me", response_model=UserRead)
async def read_users_me(current_user: Annotated[User, Depends(get_current_active_user)]) -> UserRead:
    return UserRead.model_validate(current_user)


@app.get("/briefs", response_model=list[BriefRead])
async def list_briefs(
    session: Annotated[Session, Depends(get_session)],
    current_user: Annotated[User, Depends(get_current_active_user)],
) -> list[BriefRead]:
    statement = select(Brief).where(Brief.owner_id == current_user.id).order_by(Brief.created_at.desc())
    results = session.exec(statement).all()
    return [BriefRead.model_validate(brief) for brief in results]


@app.post("/briefs/generate", response_model=BriefPreview)
async def generate_brief(
    brief_in: BriefCreate,
    current_user: Annotated[User, Depends(get_current_active_user)],
) -> BriefPreview:
    data = brief_in.model_dump()
    data.setdefault("title", "Brief sem título")
    generated = generate_brief_content(data)
    timestamp = datetime.utcnow()
    return BriefPreview(
        **data,
        generated_brief=generated,
        id=None,
        created_at=timestamp,
        updated_at=timestamp,
    )


@app.post("/briefs", response_model=BriefRead, status_code=status.HTTP_201_CREATED)
async def create_brief(
    brief_in: BriefCreate,
    session: Annotated[Session, Depends(get_session)],
    current_user: Annotated[User, Depends(get_current_active_user)],
) -> BriefRead:
    data = brief_in.model_dump()
    data.setdefault("title", "Brief sem título")
    if not data.get("generated_brief"):
        data["generated_brief"] = generate_brief_content(data)
    brief = Brief(**data, owner_id=current_user.id)
    session.add(brief)
    session.commit()
    session.refresh(brief)
    return BriefRead.model_validate(brief)


@app.get("/briefs/{brief_id}", response_model=BriefRead)
async def get_brief(
    brief_id: int,
    session: Annotated[Session, Depends(get_session)],
    current_user: Annotated[User, Depends(get_current_active_user)],
) -> BriefRead:
    brief = session.get(Brief, brief_id)
    if not brief or brief.owner_id != current_user.id:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Brief não encontrado")
    return BriefRead.model_validate(brief)


@app.put("/briefs/{brief_id}", response_model=BriefRead)
async def update_brief(
    brief_id: int,
    brief_update: BriefUpdate,
    session: Annotated[Session, Depends(get_session)],
    current_user: Annotated[User, Depends(get_current_active_user)],
) -> BriefRead:
    brief = session.get(Brief, brief_id)
    if not brief or brief.owner_id != current_user.id:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Brief não encontrado")
    update_data = brief_update.model_dump(exclude_unset=True)
    for key, value in update_data.items():
        setattr(brief, key, value)
    brief.updated_at = datetime.utcnow()
    session.add(brief)
    session.commit()
    session.refresh(brief)
    return BriefRead.model_validate(brief)


@app.delete("/briefs/{brief_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_brief(
    brief_id: int,
    session: Annotated[Session, Depends(get_session)],
    current_user: Annotated[User, Depends(get_current_active_user)],
) -> None:
    brief = session.get(Brief, brief_id)
    if not brief or brief.owner_id != current_user.id:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Brief não encontrado")
    session.delete(brief)
    session.commit()


@app.get("/health")
async def health() -> dict[str, str]:
    return {"status": "ok", "app": settings.app_name}
