from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers import search, booking, availability
from database import engine, Base

# Create tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Travint API",
    description="Fast API for search, booking, and real-time operations",
    version="1.0.0"
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(search.router, prefix="/api/v1/search", tags=["search"])
app.include_router(booking.router, prefix="/api/v1/booking", tags=["booking"])
app.include_router(availability.router, prefix="/api/v1/availability", tags=["availability"])

@app.get("/")
async def root():
    return {"message": "Travint FastAPI - Ready", "version": "1.0.0"}

@app.get("/health")
async def health_check():
    return {"status": "healthy"}
