@echo off
echo ========================================
echo   GitHub Push Script for Travint
echo ========================================
echo.

REM Check if git is installed
git --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Git is not installed!
    echo Please install Git from: https://git-scm.com/download/win
    pause
    exit /b 1
)

echo Step 1: Initializing Git repository...
if not exist .git (
    git init
    echo Git initialized!
) else (
    echo Git already initialized.
)

echo.
echo Step 2: Adding all files...
git add .

echo.
echo Step 3: Creating commit...
git commit -m "Initial commit - travel booking website"

echo.
echo ========================================
echo   IMPORTANT: Enter Your GitHub Info
echo ========================================
echo.
set /p GITHUB_USERNAME="Enter your GitHub username: "

echo.
echo Step 4: Connecting to GitHub...
git remote add origin https://github.com/%GITHUB_USERNAME%/travint.git

echo.
echo Step 5: Pushing to GitHub...
git branch -M main
git push -u origin main

echo.
echo ========================================
echo   SUCCESS! Project pushed to GitHub!
echo ========================================
echo.
echo Your repository is now at:
echo https://github.com/%GITHUB_USERNAME%/travint
echo.
echo Next steps:
echo 1. Go to your GitHub repo
echo 2. Add topics: travel, nextjs, django, fastapi
echo 3. Pin it to your profile
echo.
pause
