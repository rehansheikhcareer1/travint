from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from typing import Optional
from database import get_db
from sqlalchemy import text

router = APIRouter()

@router.get("/")
async def search_tours(
    q: Optional[str] = Query(None, description="Search query"),
    country: Optional[str] = Query(None, description="Country filter"),
    city: Optional[str] = Query(None, description="City filter"),
    min_price: Optional[float] = Query(None, description="Minimum price"),
    max_price: Optional[float] = Query(None, description="Maximum price"),
    difficulty: Optional[str] = Query(None, description="Difficulty level"),
    limit: int = Query(20, le=100),
    offset: int = Query(0),
    db: Session = Depends(get_db)
):
    """
    Fast search endpoint for tours with filters
    """
    query = """
        SELECT 
            t.id, t.title, t.slug, t.short_desc, t.duration_days, 
            t.base_price, t.currency, t.difficulty,
            c.name as city_name, co.name as country_name,
            (SELECT image_url FROM tours_tourimage WHERE tour_id = t.id AND is_primary = true LIMIT 1) as primary_image
        FROM tours_tour t
        JOIN tours_city c ON t.city_id = c.id
        JOIN tours_country co ON c.country_id = co.id
        WHERE t.is_published = true
    """
    
    params = {}
    
    if q:
        query += " AND (t.title ILIKE :search OR t.short_desc ILIKE :search OR c.name ILIKE :search)"
        params['search'] = f"%{q}%"
    
    if country:
        query += " AND co.name ILIKE :country"
        params['country'] = f"%{country}%"
    
    if city:
        query += " AND c.name ILIKE :city"
        params['city'] = f"%{city}%"
    
    if min_price:
        query += " AND t.base_price >= :min_price"
        params['min_price'] = min_price
    
    if max_price:
        query += " AND t.base_price <= :max_price"
        params['max_price'] = max_price
    
    if difficulty:
        query += " AND t.difficulty = :difficulty"
        params['difficulty'] = difficulty
    
    query += " ORDER BY t.is_featured DESC, t.created_at DESC LIMIT :limit OFFSET :offset"
    params['limit'] = limit
    params['offset'] = offset
    
    result = db.execute(text(query), params)
    tours = [dict(row._mapping) for row in result]
    
    return {
        "count": len(tours),
        "results": tours
    }

@router.get("/suggestions")
async def search_suggestions(
    q: str = Query(..., min_length=2),
    db: Session = Depends(get_db)
):
    """
    Quick autocomplete suggestions
    """
    query = text("""
        SELECT DISTINCT title, slug, 'tour' as type FROM tours_tour 
        WHERE title ILIKE :search AND is_published = true
        LIMIT 5
        UNION
        SELECT DISTINCT name, slug, 'city' as type FROM tours_city 
        WHERE name ILIKE :search
        LIMIT 5
    """)
    
    result = db.execute(query, {"search": f"%{q}%"})
    suggestions = [dict(row._mapping) for row in result]
    
    return {"suggestions": suggestions}
