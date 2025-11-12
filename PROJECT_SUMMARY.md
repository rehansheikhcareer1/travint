# Travint - Travel Booking Website

## What I Built

A travel booking platform where users can browse destinations, view tours, and make bookings. Built this as a full-stack project to learn modern web development.

## Tech Stack

**Backend:**
- Django - for the main website and admin panel
- FastAPI - for faster API responses
- PostgreSQL - database
- Redis - for caching (makes things faster)

**Frontend:**
- Next.js with TypeScript
- Tailwind CSS - for styling
- Framer Motion - for animations
- React Icons - for icons

## Main Features

**What Users Can Do:**
- Browse 70+ cities and destinations
- Search for tours and places
- View tour details with images and pricing
- Book tours (4-step booking process)
- Sign up / Sign in
- View trekking destinations (25 treks)
- Listen to background music while browsing

**Design Stuff:**
- Responsive design (works on mobile, tablet, desktop)
- Smooth animations when you scroll or hover
- Interactive navbar that hides when scrolling down
- Search with autocomplete suggestions
- Notifications panel for offers
- Music player with volume control

**Technical Stuff:**
- Docker setup for easy deployment
- REST APIs for frontend-backend communication
- Admin panel to manage content
- Database with sample data already loaded

## Project Structure

```
travint/
├── backend/
│   ├── django_app/          # Main backend
│   └── fastapi_app/         # Fast APIs
├── frontend/
│   ├── app/                 # Pages
│   ├── components/          # Reusable components
│   └── public/              # Images, music
└── docker-compose.yml       # To run everything
```

## Pages I Built

**Main Pages:**
- Homepage - hero section, destinations, tours, trekking
- Destinations - Paris, Tokyo, Dubai, Bali (with detail pages)
- Tours - 70+ cities in grid layout
- Trekking - 25 trek destinations with details
- About - company info with my photo as CEO
- Contact - contact form
- Booking - 4-step booking process
- Sign In / Sign Up - user authentication

**Components:**
- Navbar - with search, notifications, profile dropdown
- Footer - with links and info
- Music Player - background music with controls
- Search Box - with autocomplete
- Destination Cards - clickable with hover effects

## How It Works

**Backend APIs:**
- Django handles tours, bookings, user data
- FastAPI handles search (faster response)
- PostgreSQL stores everything
- Admin panel to add/edit tours

**Frontend:**
- Next.js for pages and routing
- Components are reusable
- Tailwind for quick styling
- Animations using Framer Motion

## What I Learned

- How to build a full-stack app from scratch
- Working with multiple backends (Django + FastAPI)
- Making responsive designs
- Using TypeScript with React
- Docker for deployment
- Database design and relationships
- API integration
- State management in React

## Challenges I Faced

- Making navbar hide/show on scroll smoothly
- Getting images to load properly
- Making the booking flow intuitive
- Responsive design for all screen sizes
- Integrating two backends

## Future Improvements

Things I want to add later:
- Payment gateway (Razorpay or Stripe)
- Email notifications
- User reviews and ratings
- Wishlist feature
- More destinations
- Blog section
- Multi-language support

## How to Run

```bash
# Start all servers
docker-compose up -d

# Setup database (first time only)
docker-compose exec django python manage.py migrate
docker-compose exec django python manage.py seed_data

# Stop everything
docker-compose down
```

**Or run manually:**
```bash
# Backend
cd backend/django_app
python manage.py runserver

cd backend/fastapi_app
uvicorn main:app --reload --port 8001

# Frontend
cd frontend
npm run dev
```

## URLs

- Frontend: http://localhost:3000
- Django: http://localhost:8000
- FastAPI: http://localhost:8001
- Admin Panel: http://localhost:8000/admin

## Known Issues

- Some images are placeholders (need to add real photos)
- Backend API integration is partial
- Payment gateway not integrated yet
- Need to add proper error handling in some places

## Notes

- Used Unsplash for most images (free)
- Music files are in `frontend/public/music/`
- Database has sample data for testing
- All 70+ cities are already added

---

**Built by Rehan Sheikh**  
This is my personal project to learn full-stack development. Feel free to check out the code! 
