@echo off
setlocal
cd /d "%~dp0"

set "NODE_EXE=C:\Program Files\nodejs\node.exe"
set "LOG_FILE=%~dp0server.out.log"
set "ERR_FILE=%~dp0server.err.log"

echo Starting Local CRM...
echo Folder: %CD%
echo.

if not exist "%NODE_EXE%" (
  echo Node.js was not found at:
  echo %NODE_EXE%
  echo.
  echo Trying node from PATH...
  where node >nul 2>nul
  if errorlevel 1 (
    echo Node.js is not installed or not available.
    echo Please install Node.js, then run this file again.
    pause
    exit /b 1
  )
  set "NODE_EXE=node"
)

echo Checking port 3000...
netstat -ano | findstr ":3000" >nul 2>nul
if not errorlevel 1 (
  echo.
  echo Port 3000 appears to be in use.
  echo If CRM still cannot open, close the old CRM window or restart Windows.
  echo.
)

echo.
echo Open this address after you see "Local CRM is running":
echo http://localhost:3000
echo.
echo Keep this window open. Closing it will stop the CRM server.
echo Error log:
echo %ERR_FILE%
echo.

echo ===== CRM start %DATE% %TIME% =====> "%LOG_FILE%"
echo ===== CRM errors %DATE% %TIME% =====> "%ERR_FILE%"
"%NODE_EXE%" server.js 2>> "%ERR_FILE%"

echo.
echo CRM server stopped or failed to start.
echo.
echo Error log:
type "%ERR_FILE%"
echo.
pause
