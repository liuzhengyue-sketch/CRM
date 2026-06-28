@echo off
setlocal
cd /d "%~dp0"

echo Configure Supabase for Local CRM
echo.
echo You can find these values in Supabase:
echo Project Settings ^> API
echo.

set /p SUPABASE_URL_INPUT=SUPABASE_URL: 
set /p SUPABASE_KEY_INPUT=SUPABASE_SERVICE_ROLE_KEY: 

if "%SUPABASE_URL_INPUT%"=="" (
  echo SUPABASE_URL is required.
  pause
  exit /b 1
)

if "%SUPABASE_KEY_INPUT%"=="" (
  echo SUPABASE_SERVICE_ROLE_KEY is required.
  pause
  exit /b 1
)

echo %SUPABASE_KEY_INPUT% | findstr /b "sb_publishable_" >nul
if not errorlevel 1 (
  echo.
  echo This is a publishable key, not a backend service role key.
  echo Please copy the service_role key or server-side secret key from Supabase.
  pause
  exit /b 1
)

> ".env" echo SUPABASE_URL=%SUPABASE_URL_INPUT%
>> ".env" echo SUPABASE_SERVICE_ROLE_KEY=%SUPABASE_KEY_INPUT%

echo.
echo .env has been saved.
echo Uploading local CRM data to Supabase...
echo.

npm run seed:supabase

echo.
echo Done. Close the CRM window and double-click 启动CRM.bat again.
echo Then open http://localhost:3000/api/health and check storage is supabase.
echo.
pause
