from pydantic import BaseModel, EmailStr
from typing import Optional
from datetime import datetime

# Blog Schemas
class BlogPostCreate(BaseModel):
    title: str
    slug: str
    excerpt: str
    content: str
    featured_image: Optional[str] = None
    tags: str
    published: bool = False

class BlogPostUpdate(BaseModel):
    title: Optional[str] = None
    excerpt: Optional[str] = None
    content: Optional[str] = None
    featured_image: Optional[str] = None
    tags: Optional[str] = None
    published: Optional[bool] = None

class BlogPostResponse(BaseModel):
    id: int
    title: str
    slug: str
    excerpt: str
    content: str
    featured_image: Optional[str]
    tags: str
    published: bool
    view_count: int
    created_at: datetime
    updated_at: datetime
    published_at: Optional[datetime]

    class Config:
        from_attributes = True

# Skill Schemas
class SkillCreate(BaseModel):
    name: str
    category: str
    proficiency: int
    description: Optional[str] = None
    display_order: int = 0

class SkillResponse(BaseModel):
    id: int
    name: str
    category: str
    proficiency: int
    description: Optional[str]
    display_order: int

    class Config:
        from_attributes = True

# Project Schemas
class ProjectCreate(BaseModel):
    name: str
    description: str
    url: str
    github_url: Optional[str] = None
    image_url: Optional[str] = None
    technologies: str
    featured: bool = False
    display_order: int = 0

class ProjectResponse(BaseModel):
    id: int
    name: str
    description: str
    url: str
    github_url: Optional[str]
    image_url: Optional[str]
    technologies: str
    featured: bool
    display_order: int
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True

# Contact Schemas
class ContactCreate(BaseModel):
    name: str
    email: EmailStr
    subject: str
    message: str

class ContactResponse(BaseModel):
    id: int
    name: str
    email: str
    subject: str
    message: str
    read: bool
    created_at: datetime

    class Config:
        from_attributes = True

# User/Auth Schemas
class UserCreate(BaseModel):
    email: EmailStr
    password: str

class UserResponse(BaseModel):
    id: int
    email: str
    is_active: bool

    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    email: Optional[str] = None
