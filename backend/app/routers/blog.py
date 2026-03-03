from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from sqlalchemy import desc
from typing import List
from datetime import datetime
from ..database import get_db
from ..models import BlogPost
from ..schemas import BlogPostCreate, BlogPostUpdate, BlogPostResponse
from ..auth import get_current_user

router = APIRouter(prefix="/api/blog", tags=["blog"])

@router.get("", response_model=List[BlogPostResponse])
def get_blog_posts(
    published_only: bool = True,
    skip: int = 0,
    limit: int = 10,
    db: Session = Depends(get_db)
):
    """Get blog posts with pagination"""
    query = db.query(BlogPost)
    if published_only:
        query = query.filter(BlogPost.published == True)

    posts = query.order_by(desc(BlogPost.published_at)).offset(skip).limit(limit).all()
    return posts

@router.get("/{slug}", response_model=BlogPostResponse)
def get_blog_post(
    slug: str,
    db: Session = Depends(get_db)
):
    """Get a blog post by slug"""
    post = db.query(BlogPost).filter(BlogPost.slug == slug).first()
    if not post:
        raise HTTPException(status_code=404, detail="Blog post not found")

    # Increment view count
    post.view_count += 1
    db.commit()

    return post

@router.post("", response_model=BlogPostResponse, status_code=status.HTTP_201_CREATED)
def create_blog_post(
    post: BlogPostCreate,
    current_user = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Create a new blog post (admin only)"""
    db_post = BlogPost(**post.dict())
    if db_post.published:
        db_post.published_at = datetime.utcnow()

    db.add(db_post)
    db.commit()
    db.refresh(db_post)
    return db_post

@router.put("/{post_id}", response_model=BlogPostResponse)
def update_blog_post(
    post_id: int,
    post_update: BlogPostUpdate,
    current_user = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Update a blog post (admin only)"""
    db_post = db.query(BlogPost).filter(BlogPost.id == post_id).first()
    if not db_post:
        raise HTTPException(status_code=404, detail="Blog post not found")

    update_data = post_update.dict(exclude_unset=True)

    # Handle published state change
    if "published" in update_data and update_data["published"] and not db_post.published:
        update_data["published_at"] = datetime.utcnow()

    for key, value in update_data.items():
        setattr(db_post, key, value)

    db.commit()
    db.refresh(db_post)
    return db_post

@router.delete("/{post_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_blog_post(
    post_id: int,
    current_user = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Delete a blog post (admin only)"""
    db_post = db.query(BlogPost).filter(BlogPost.id == post_id).first()
    if not db_post:
        raise HTTPException(status_code=404, detail="Blog post not found")

    db.delete(db_post)
    db.commit()
    return None
