# Travint - Travel Booking Platform

A full-stack travel booking website built with Next.js, Django, and FastAPI.

## About

I built this as a personal project to learn full-stack development. The idea was to create a platform where people can easily browse destinations and book travel packages. Started working on it in early January 2025 and it's been a great learning experience.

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

This project helped me understand:
- Working with multiple backends (Django + FastAPI)
- Next.js 14 app router and server components
- Framer Motion for animations
- Building responsive UIs with Tailwind
- User authentication and session management

## TODO

- [ ] Payment integration (Stripe/Razorpay)
- [ ] Real booking availability check
- [ ] User reviews system
- [ ] Admin panel
- [ ] Email notifications
- [ ] Better error handling

## Contact

Feel free to reach out if you have questions or want to collaborate!

---

*This is a learning project. Some features are still in development.*
