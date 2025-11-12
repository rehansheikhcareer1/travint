# Travint Setup Guide

## Quick Start (5 minutes)

### 1. Start Services
```bash
docker-compose up -d
```

Wait for all services to start (30-60 seconds).

### 2. Setup Database
```bash
# Run migrations
docker-compose exec django python manage.py migrate

# Create admin user
docker-compose exec django python manage.py createsuperuser
# Username: admin
# Email: admin@travint.com
# Password: (your choice)

# Load sample data (26 countries, 260+ cities, tours)
docker-compose exec django python manage.py seed_data
```

### 3. Access Applications

- **Website**: http://localhost:3000
- **Django Admin**: http://localhost:8000/admin
- **FastAPI Docs**: http://localhost:8001/docs
- **Database**: localhost:5432
- **Redis**: localhost:6379

## Add Your Music

1. Copy your music files to `frontend/public/music/`
2. Rename main file to `ambient-travel.mp3` or update `MusicPlayer.tsx`

## Unsplash Images (Optional)

1. Get free API key: https://unsplash.com/developers
2. Add to `frontend/.env.local`:
```
NEXT_PUBLIC_UNSPLASH_ACCESS_KEY=your_key_here
```

## Stop Services
```bash
docker-compose down
```

## Troubleshooting

**Port already in use:**
```bash
# Change ports in docker-compose.yml
ports:
  - "3001:3000"  # Frontend
  - "8001:8000"  # Django
```

**Database connection error:**
```bash
# Reset database
docker-compose down -v
docker-compose up -d
# Run migrations again
```

**Frontend not loading:**
```bash
# Rebuild frontend
docker-compose build frontend
docker-compose up -d frontend
```

## Development Mode

**Backend hot reload:** Already enabled in docker-compose

**Frontend hot reload:** Already enabled, changes reflect instantly

## Production Deployment

1. Update `.env` with production values
2. Set `DEBUG=False`
3. Configure proper SECRET_KEY
4. Setup PostgreSQL backup
5. Use Nginx reverse proxy
6. Enable HTTPS
7. Configure CDN for static files

Built by Rehan - 2024
