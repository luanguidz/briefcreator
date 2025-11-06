from __future__ import annotations

from datetime import datetime
from typing import Optional

from sqlmodel import Field, Relationship, SQLModel


class UserBase(SQLModel):
    email: str = Field(index=True, unique=True)
    full_name: str | None = None


class User(UserBase, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    hashed_password: str
    created_at: datetime = Field(default_factory=datetime.utcnow, nullable=False)
    briefs: list["Brief"] = Relationship(back_populates="owner")


class UserCreate(UserBase):
    password: str


class UserRead(UserBase):
    id: int
    created_at: datetime


class UserLogin(SQLModel):
    email: str
    password: str


class BriefBase(SQLModel):
    title: str
    product: str
    audience: str
    tone: str
    objectives: str
    deliverables: str
    generated_brief: str | None = None


class Brief(BriefBase, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    created_at: datetime = Field(default_factory=datetime.utcnow, nullable=False)
    updated_at: datetime = Field(default_factory=datetime.utcnow, nullable=False)
    owner_id: int = Field(foreign_key="user.id")

    owner: Optional[User] = Relationship(back_populates="briefs")


class BriefCreate(BriefBase):
    pass


class BriefRead(BriefBase):
    id: int
    created_at: datetime
    updated_at: datetime


class BriefUpdate(SQLModel):
    title: str | None = None
    product: str | None = None
    audience: str | None = None
    tone: str | None = None
    objectives: str | None = None
    deliverables: str | None = None
    generated_brief: str | None = None


class BriefPreview(BriefBase):
    id: int | None = None
    created_at: datetime
    updated_at: datetime
