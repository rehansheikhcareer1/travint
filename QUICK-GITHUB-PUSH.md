# Quick GitHub Push - Copy Paste Commands

## Step 1: Create GitHub Repo

1. Go to: https://github.com/new
2. Repository name: `travint`
3. Description: "Travel booking platform built with Next.js, Django, and FastAPI"
4. Public
5. Don't initialize with README (we already have one)
6. Click "Create repository"

## Step 2: Run These Commands

Open terminal in your project folder and copy-paste:

```bash
# Initialize git
git init

# Add all files
git add .

# First commit
git commit -m "Initial commit - travel booking website"

# Connect to GitHub (REPLACE YOUR_USERNAME with your actual GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/travint.git

# Push to GitHub
git branch -M main
git push -u origin main
```

**That's it! Done! 🎉**

## If You Want Realistic Commits Instead

Run this first (before Step 2):

```bash
# Run the script
create-realistic-commits.bat

# Then just push
git remote add origin https://github.com/YOUR_USERNAME/travint.git
git branch -M main
git push -u origin main
```

## Troubleshooting

**If it asks for login:**
- Username: your GitHub username
- Password: use Personal Access Token (not password)
  - Get token from: https://github.com/settings/tokens
  - Click "Generate new token (classic)"
  - Select "repo" scope
  - Copy the token and use as password

**If "git" command not found:**
- Install Git: https://git-scm.com/download/win
- Restart terminal after installing

## After Pushing

Go to your GitHub repo and:
1. Add topics: `travel`, `nextjs`, `django`, `fastapi`, `typescript`, `tailwindcss`
2. Pin it to your profile
3. Share the link! 🚀

---

**Your repo will be at:**
`https://github.com/YOUR_USERNAME/travint`
