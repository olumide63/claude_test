from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.responses import JSONResponse
from sqlalchemy.orm import Session
from typing import List
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
import logging

from ..database import get_db
from ..models import ContactSubmission
from ..schemas import ContactCreate, ContactResponse
from ..config import settings
from ..auth import get_current_user

router = APIRouter(prefix="/api/contact", tags=["contact"])
logger = logging.getLogger(__name__)

def send_email(name: str, email: str, subject: str, message: str):
    """Send email notification for contact form submission"""
    try:
        # For development, just log it
        if settings.environment == "development":
            logger.info(f"Contact form submission: {name} ({email}) - {subject}")
            return True

        # For production, use AWS SES or SMTP
        msg = MIMEMultipart()
        msg["From"] = settings.admin_email
        msg["To"] = settings.admin_email
        msg["Subject"] = f"New Contact Form Submission: {subject}"

        body = f"""
        New contact form submission:

        Name: {name}
        Email: {email}
        Subject: {subject}

        Message:
        {message}
        """

        msg.attach(MIMEText(body, "plain"))

        # This is a placeholder - implement actual email sending based on your provider
        logger.info(f"Email would be sent to {settings.admin_email}")
        return True

    except Exception as e:
        logger.error(f"Failed to send email: {str(e)}")
        return False

@router.post("", response_model=ContactResponse, status_code=status.HTTP_201_CREATED)
def create_contact_submission(
    contact: ContactCreate,
    db: Session = Depends(get_db)
):
    """Submit a contact form"""
    db_contact = ContactSubmission(**contact.dict())
    db.add(db_contact)
    db.commit()
    db.refresh(db_contact)

    # Send notification email
    send_email(
        name=contact.name,
        email=contact.email,
        subject=contact.subject,
        message=contact.message
    )

    return db_contact

@router.get("", response_model=List[ContactResponse])
def get_submissions(
    current_user = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Get all contact submissions (admin only)"""
    submissions = db.query(ContactSubmission).order_by(
        ContactSubmission.created_at.desc()
    ).all()
    return submissions

@router.put("/{submission_id}/read")
def mark_as_read(
    submission_id: int,
    current_user = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Mark a submission as read (admin only)"""
    submission = db.query(ContactSubmission).filter(
        ContactSubmission.id == submission_id
    ).first()

    if not submission:
        raise HTTPException(status_code=404, detail="Submission not found")

    submission.read = True
    db.commit()
    return {"status": "marked as read"}

@router.delete("/{submission_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_submission(
    submission_id: int,
    current_user = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Delete a submission (admin only)"""
    submission = db.query(ContactSubmission).filter(
        ContactSubmission.id == submission_id
    ).first()

    if not submission:
        raise HTTPException(status_code=404, detail="Submission not found")

    db.delete(submission)
    db.commit()
    return None
