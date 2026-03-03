from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from ..database import get_db
from ..models import Skill
from ..schemas import SkillCreate, SkillResponse
from ..auth import get_current_user

router = APIRouter(prefix="/api/skills", tags=["skills"])

@router.get("", response_model=List[SkillResponse])
def get_skills(
    category: str = None,
    db: Session = Depends(get_db)
):
    """Get all skills, optionally filtered by category"""
    query = db.query(Skill)
    if category:
        query = query.filter(Skill.category == category)

    skills = query.order_by(Skill.display_order).all()
    return skills

@router.get("/categories", response_model=List[str])
def get_skill_categories(db: Session = Depends(get_db)):
    """Get unique skill categories"""
    categories = db.query(Skill.category).distinct().all()
    return [c[0] for c in categories if c[0]]

@router.post("", response_model=SkillResponse, status_code=status.HTTP_201_CREATED)
def create_skill(
    skill: SkillCreate,
    current_user = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Create a new skill (admin only)"""
    db_skill = Skill(**skill.dict())
    db.add(db_skill)
    db.commit()
    db.refresh(db_skill)
    return db_skill

@router.put("/{skill_id}", response_model=SkillResponse)
def update_skill(
    skill_id: int,
    skill_update: SkillCreate,
    current_user = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Update a skill (admin only)"""
    db_skill = db.query(Skill).filter(Skill.id == skill_id).first()
    if not db_skill:
        raise HTTPException(status_code=404, detail="Skill not found")

    for key, value in skill_update.dict().items():
        setattr(db_skill, key, value)

    db.commit()
    db.refresh(db_skill)
    return db_skill

@router.delete("/{skill_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_skill(
    skill_id: int,
    current_user = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Delete a skill (admin only)"""
    db_skill = db.query(Skill).filter(Skill.id == skill_id).first()
    if not db_skill:
        raise HTTPException(status_code=404, detail="Skill not found")

    db.delete(db_skill)
    db.commit()
    return None
