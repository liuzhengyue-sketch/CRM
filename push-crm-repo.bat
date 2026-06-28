@echo off
setlocal
cd /d "%~dp0"

echo Pushing Local CRM to GitHub...
echo Repository: https://github.com/liuzhengyue-sketch/CRM.git
echo.

where git >nul 2>nul
if errorlevel 1 (
  echo Git is not installed or not available in PATH.
  pause
  exit /b 1
)

git branch -M main
git remote remove origin >nul 2>nul
git remote add origin https://github.com/liuzhengyue-sketch/CRM.git
git push -u origin main

echo.
echo If the push succeeded, refresh the GitHub repository page.
echo Then deploy this repository from Render.
echo.
pause
