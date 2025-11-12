from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from pydantic import BaseModel, EmailStr
from typing import Optional
from database import get_db
from sqlalchemy import text
import uuid
from datetime import datetime

router = APIRouter()

class BookingRequest(BaseModel):
    tour_id: int
    inventory_date: str
    guest_name: str
    guest_email: EmailStr
    guest_phone: str
    num_guests: int
    special_requests: Optional[str] = None

class BookingResponse(BaseModel):
    booking_id: str
    status: str
    total_price: float
    currency: str
    message: str

@router.post("/create", response_model=BookingResponse)
async def create_booking(
    booking: BookingRequest,
    db: Session = Depends(get_db)
):
    """
    Create a new booking with inventory lock
    """
    # Check inventory availability
    inventory_query = text("""
        SELECT id, seats_total, seats_booked, price, currency, status
        FROM tours_tourinventory
        WHERE tour_id = :tour_id AND date = :date
    """)
    
    inventory = db.execute(
        inventory_query, 
        {"tour_id": booking.tour_id, "date": booking.inventory_date}
    ).fetchone()
    
    if not inventory:
        raise HTTPException(status_code=404, detail="Tour date not available")
    
    available_seats = inventory.seats_total - inventory.seats_booked
    
    if available_seats < booking.num_guests:
        raise HTTPException(
            status_code=400, 
            detail=f"Only {available_seats} seats available"
        )
    
    # Create booking
    booking_id = str(uuid.uuid4())
    total_price = float(inventory.price) * booking.num_guests
    
    insert_query = text("""
        INSERT INTO bookings_booking 
        (booking_id, tour_id, inventory_id, guest_name, guest_email, guest_phone, 
         num_guests, total_price, currency, status, created_at, updated_at)
        VALUES 
        (:booking_id, :tour_id, :inventory_id, :guest_name, :guest_email, :guest_phone,
         :num_guests, :total_price, :currency, 'pending', :now, :now)
    """)
    
    db.execute(insert_query, {
        "booking_id": booking_id,
        "tour_id": booking.tour_id,
        "inventory_id": inventory.id,
        "guest_name": booking.guest_name,
        "guest_email": booking.guest_email,
        "guest_phone": booking.guest_phone,
        "num_guests": booking.num_guests,
        "total_price": total_price,
        "currency": inventory.currency,
        "now": datetime.utcnow()
    })
    
    # Update inventory (temporary lock)
    update_inventory = text("""
        UPDATE tours_tourinventory 
        SET seats_booked = seats_booked + :num_guests
        WHERE id = :inventory_id
    """)
    
    db.execute(update_inventory, {
        "num_guests": booking.num_guests,
        "inventory_id": inventory.id
    })
    
    db.commit()
    
    return BookingResponse(
        booking_id=booking_id,
        status="pending",
        total_price=total_price,
        currency=inventory.currency,
        message="Booking created successfully. Complete payment to confirm."
    )

@router.get("/{booking_id}")
async def get_booking(
    booking_id: str,
    db: Session = Depends(get_db)
):
    """
    Get booking details
    """
    query = text("""
        SELECT 
            b.booking_id, b.guest_name, b.guest_email, b.num_guests,
            b.total_price, b.currency, b.status, b.created_at,
            t.title as tour_title, t.slug as tour_slug,
            ti.date as tour_date
        FROM bookings_booking b
        JOIN tours_tour t ON b.tour_id = t.id
        JOIN tours_tourinventory ti ON b.inventory_id = ti.id
        WHERE b.booking_id = :booking_id
    """)
    
    result = db.execute(query, {"booking_id": booking_id}).fetchone()
    
    if not result:
        raise HTTPException(status_code=404, detail="Booking not found")
    
    return dict(result._mapping)
