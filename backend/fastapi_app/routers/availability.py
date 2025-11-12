from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from database import get_db
from sqlalchemy import text
from datetime import datetime, timedelta

router = APIRouter()

@router.get("/")
async def check_availability(
    tour_id: int = Query(..., description="Tour ID"),
    from_date: str = Query(None, description="Start date (YYYY-MM-DD)"),
    to_date: str = Query(None, description="End date (YYYY-MM-DD)"),
    db: Session = Depends(get_db)
):
    """
    Check tour availability for date range
    """
    query = """
        SELECT 
            id, date, seats_total, seats_booked, 
            (seats_total - seats_booked) as seats_available,
            price, currency, status
        FROM tours_tourinventory
        WHERE tour_id = :tour_id
    """
    
    params = {"tour_id": tour_id}
    
    if from_date:
        query += " AND date >= :from_date"
        params['from_date'] = from_date
    
    if to_date:
        query += " AND date <= :to_date"
        params['to_date'] = to_date
    else:
        # Default: next 90 days
        default_end = (datetime.now() + timedelta(days=90)).strftime('%Y-%m-%d')
        query += " AND date <= :to_date"
        params['to_date'] = default_end
    
    query += " ORDER BY date ASC"
    
    result = db.execute(text(query), params)
    availability = [dict(row._mapping) for row in result]
    
    return {
        "tour_id": tour_id,
        "dates": availability
    }

@router.get("/calendar/{tour_id}")
async def availability_calendar(
    tour_id: int,
    month: int = Query(None, ge=1, le=12),
    year: int = Query(None),
    db: Session = Depends(get_db)
):
    """
    Get availability calendar for a specific month
    """
    if not month:
        month = datetime.now().month
    if not year:
        year = datetime.now().year
    
    query = text("""
        SELECT 
            date, 
            (seats_total - seats_booked) as seats_available,
            price, status
        FROM tours_tourinventory
        WHERE tour_id = :tour_id 
        AND EXTRACT(MONTH FROM date) = :month
        AND EXTRACT(YEAR FROM date) = :year
        ORDER BY date
    """)
    
    result = db.execute(query, {
        "tour_id": tour_id,
        "month": month,
        "year": year
    })
    
    calendar = [dict(row._mapping) for row in result]
    
    return {
        "tour_id": tour_id,
        "month": month,
        "year": year,
        "availability": calendar
    }
