# Travint - Travel Booking Platform

A modern travel booking website built with Next.js, Django, and FastAPI.

## About This Project

This is my personal project for a travel booking platform. I wanted to create something that makes travel planning easier and more enjoyable. The idea came from my own experiences of struggling to find good travel deals and information in one place.

## Tech Stack

**Frontend:**
- Next.js 14 (React framework)
- TypeScript
- Tailwind CSS for styling
- Framer Motion for animations
- React Icons

**Backend:**
- Django (main backend)
- FastAPI (for faster API endpoints)
- PostgreSQL database

## Features I've Built

### User Features
- Browse destinations (70+ cities worldwide)
- Search for places, cities, and countries
- Book tours and packages
- User authentication (sign in/sign up)
- Notifications for special offers
- Responsive design (works on mobile, tablet, desktop)

### Booking System
- 4-step booking process
- Multiple package options (Standard, Deluxe, Premium)
- Add-ons: flights, car rental, insurance
- Real-time price calculation
- Destination autocomplete with suggestions

### UI/UX
- Smooth navbar with hide/show on scroll
- Interactive search with dropdown suggestions
- Notifications panel for offers
- Music player (4 tracks for ambiance)
- Beautiful gradient designs

## How to Run Locally

### Prerequisites
- Node.js (v18 or higher)
- Python 3.10+
- PostgreSQL

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
Frontend will run on http://localhost:3000

### Backend Setup

**Django:**
```bash
cd backend/django_app
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```
Django runs on http://localhost:8000

**FastAPI:**
```bash
cd backend/fastapi_app
pip install -r requirements.txt
uvicorn main:app --reload --port 8001
```
FastAPI runs on http://localhost:8001

## Project Structure

```
.
├── frontend/              # Next.js frontend
│   ├── app/              # App router pages
│   ├── components/       # Reusable components
│   └── public/           # Static assets
├── backend/
│   ├── django_app/       # Django backend
│   └── fastapi_app/      # FastAPI backend
└── README.md
```

## What I Learned

Building this project taught me a lot:
- How to integrate multiple backends (Django + FastAPI)
- State management in React
- Creating smooth animations with Framer Motion
- Building responsive designs
- User authentication flows
- Database design for travel bookings

## Future Plans

Things I want to add:
- [ ] Payment gateway integration
- [ ] Real-time booking availability
- [ ] User reviews and ratings
- [ ] Admin dashboard
- [ ] Email notifications
- [ ] Multi-language support
- [ ] Dark mode

## Known Issues

- Some images are placeholders (need to add real destination photos)
- Backend API integration is partial (working on it)
- Need to add proper error handling in some places

## Contact

If you have any questions or suggestions, feel free to reach out!

**Rehan Sheikh**
- Email: rehan@example.com
- GitHub: [Your GitHub]

---

*Note: This is a portfolio project and not a production-ready application. Some features are still in development.*
