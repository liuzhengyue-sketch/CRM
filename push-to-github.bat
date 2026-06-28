@echo off
setlocal
cd /d "%~dp0"

echo Push Local CRM to GitHub
echo.
echo Before running this, create an empty GitHub repository.
echo Example remote URL:
echo https://github.com/your-name/local-crm.git
echo.

set /p REMOTE_URL=GitHub repository URL: 

if "%REMOTE_URL%"=="" (
  echo GitHub repository URL is required.
  pause
  exit /b 1
)

where git >nul 2>nul
if errorlevel 1 (
  echo Git is not installed or not available in PATH.
  pause
  exit /b 1
)

if not exist ".git" (
  git init
)

git branch -M main
git remote remove origin >nul 2>nul
git remote add origin "%REMOTE_URL%"

git add .
git commit -m "Deploy local CRM" || echo Nothing new to commit.
git push -u origin main

echo.
echo If the push succeeded, open Render and create a Web Service from this repository.
echo Root Directory: local-crm only if you pushed the parent folder.
echo Root Directory: leave empty if this repository itself is local-crm.
echo.
pause
