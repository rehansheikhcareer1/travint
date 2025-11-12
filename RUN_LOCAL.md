# Run Travint Locally (Without Docker)

## Quick Start

### 1. Backend Setup (Django)

```bash
cd backend/django_app
pip install -r requirements.txt
python manage.py migrate
python manage.py createsuperuser
python manage.py seed_data
python manage.py runserver
```

Django will run on: **http://localhost:8000**

### 2. Backend API (FastAPI) - New Terminal

```bash
cd backend/fastapi_app
pip install -r requirements.txt
uvicorn main:app --reload --port 8001
```

FastAPI will run on: **http://localhost:8001**

### 3. Frontend (Next.js) - New Terminal

```bash
cd frontend
npm install
npm run dev
```

Frontend will run on: **http://localhost:3000**

## Access

- 🌐 **Website**: http://localhost:3000
- ⚙️ **Django Admin**: http://localhost:8000/admin
- 📚 **API Docs**: http://localhost:8001/docs

## Admin Credentials

Use the credentials you created during `createsuperuser` step.

## Music Setup

Copy your music file:
```
C:\Users\rehan\Desktop\Music\[your-file].mp3
→ 
frontend\public\music\ambient-travel.mp3
```

## Troubleshooting

**Port already in use:**
- Django: Change port `python manage.py runserver 8080`
- FastAPI: Change port `uvicorn main:app --reload --port 8002`
- Frontend: Change in package.json or use different port

**Module not found:**
```bash
pip install [module-name]
```

**Database locked:**
- Close all terminals
- Delete `db.sqlite3`
- Run migrations again

## Stop Services

Press `Ctrl+C` in each terminal window.

---
Built by Rehan - 2024
