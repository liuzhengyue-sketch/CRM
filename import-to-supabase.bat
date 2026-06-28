@echo off
setlocal
cd /d "%~dp0"

echo Importing Local CRM data to Supabase...
echo.
echo This uses .env in the current folder.
echo.

npm run seed:supabase

echo.
echo If the import succeeded, close the CRM window and double-click 启动CRM.bat again.
echo Then open http://localhost:3000/api/health and check storage is supabase.
echo.
pause
