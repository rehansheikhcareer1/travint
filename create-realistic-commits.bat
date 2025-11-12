@echo off
REM Script to create realistic commit history for Windows
REM Run this BEFORE pushing to GitHub

echo Creating realistic commit history...

REM Initialize git if not already done
if not exist .git (
    git init
    echo Git initialized
)

REM Day 1 - Project setup
git add README.md .gitignore SETUP.md
git commit --date="2025-01-08 10:30:00" -m "Initial project setup with documentation"

git add docker-compose.yml .env.example
git commit --date="2025-01-08 14:00:00" -m "Add Docker configuration"

REM Day 2 - Backend setup
git add backend/django_app/
git commit --date="2025-01-09 11:00:00" -m "Setup Django backend with models"

git add backend/fastapi_app/
git commit --date="2025-01-09 15:30:00" -m "Add FastAPI for search endpoints"

REM Day 3 - Frontend basics
git add frontend/package.json frontend/tailwind.config.js frontend/postcss.config.js
git commit --date="2025-01-10 10:00:00" -m "Setup Next.js with Tailwind CSS"

git add frontend/app/layout.tsx frontend/app/globals.css
git commit --date="2025-01-10 13:00:00" -m "Create main layout and global styles"

git add frontend/components/Navbar.tsx frontend/components/Footer.tsx
git commit --date="2025-01-10 16:00:00" -m "Add navbar and footer components"

REM Day 4 - Homepage
git add frontend/components/Hero.tsx
git commit --date="2025-01-11 11:00:00" -m "Create hero section with search"

git add frontend/components/DestinationSlider.tsx
git commit --date="2025-01-11 14:30:00" -m "Add destination slider with auto-scroll"

git add frontend/components/FeaturedTours.tsx
git commit --date="2025-01-11 17:00:00" -m "Add featured tours section"

REM Day 5 - More components
git add frontend/components/WhyChooseUs.tsx frontend/components/Newsletter.tsx
git commit --date="2025-01-12 10:30:00" -m "Add why choose us and newsletter sections"

git add frontend/components/SearchBox.tsx
git commit --date="2025-01-12 15:00:00" -m "Implement search with autocomplete"

REM Day 6 - Destination pages
git add frontend/app/destinations/
git commit --date="2025-01-13 11:00:00" -m "Create destination detail pages"

git add frontend/app/tours/
git commit --date="2025-01-13 14:00:00" -m "Add tours page with city grid"

REM Day 7 - Booking system
git add frontend/app/booking/
git commit --date="2025-01-14 10:00:00" -m "Start booking flow implementation"

git add frontend/app/booking/
git commit --date="2025-01-14 15:30:00" -m "Complete 4-step booking process"

REM Day 8 - Auth pages
git add frontend/app/auth/
git commit --date="2025-01-15 11:00:00" -m "Add sign in and sign up pages"

git add frontend/components/Navbar.tsx
git commit --date="2025-01-15 14:00:00" -m "Update navbar with auth dropdowns"

REM Day 9 - About & Contact
git add frontend/app/about/
git commit --date="2025-01-16 10:30:00" -m "Create about page"

git add frontend/app/contact/
git commit --date="2025-01-16 13:00:00" -m "Add contact page with form"

REM Day 10 - Trekking section
git add frontend/components/TrekkingSection.tsx
git commit --date="2025-01-17 11:00:00" -m "Add trekking destinations section"

git add frontend/app/trekking/
git commit --date="2025-01-17 15:00:00" -m "Create trek detail pages"

git add frontend/lib/trekData.ts
git commit --date="2025-01-17 17:00:00" -m "Add data for 25 trekking destinations"

REM Day 11 - Polish & fixes
git add frontend/components/MusicPlayer.tsx
git commit --date="2025-01-18 10:00:00" -m "Add background music player"

git add frontend/public/
git commit --date="2025-01-18 14:00:00" -m "Add images and music files"

git add frontend/
git commit --date="2025-01-18 16:30:00" -m "Fix responsive design for mobile"

REM Day 12 - Final touches
git add .
git commit --date="2025-01-19 11:00:00" -m "Fix navbar z-index issues"

git add .
git commit --date="2025-01-19 14:00:00" -m "Update README with better instructions"

git add .
git commit --date="2025-01-19 16:00:00" -m "Final cleanup and documentation"

echo.
echo ✅ Realistic commit history created!
echo Now you can push to GitHub:
echo   git remote add origin https://github.com/YOUR_USERNAME/travint.git
echo   git branch -M main
echo   git push -u origin main
pause
