@echo off
setlocal
cd /d "%~dp0"

set "LOG_FILE=%~dp0push-log.txt"

echo Pushing Local CRM to GitHub...
echo Repository: https://github.com/liuzhengyue-sketch/CRM.git
echo.
echo Log file: %LOG_FILE%
echo.

echo ===== Push started %DATE% %TIME% =====> "%LOG_FILE%"
echo Folder: %CD%>> "%LOG_FILE%"
echo Repository: https://github.com/liuzhengyue-sketch/CRM.git>> "%LOG_FILE%"
echo.>> "%LOG_FILE%"

where git >nul 2>nul
if errorlevel 1 (
  echo Git is not installed or not available in PATH.
  echo Git is not installed or not available in PATH.>> "%LOG_FILE%"
  pause
  exit /b 1
)

echo Git version:
git --version
git --version>> "%LOG_FILE%" 2>&1

echo.
echo Marking this folder as a trusted Git directory...
git config --global --add safe.directory "%CD%"
git config --global --add safe.directory "%CD%">> "%LOG_FILE%" 2>&1

git branch -M main
git remote remove origin >nul 2>nul
git remote add origin https://github.com/liuzhengyue-sketch/CRM.git

echo.
echo Current Git status:
git status --short
git status --short>> "%LOG_FILE%" 2>&1

echo.
echo Remote:
git remote -v
git remote -v>> "%LOG_FILE%" 2>&1

echo.
echo Pushing now. If GitHub asks you to sign in, complete the login window.
echo.
git push -u origin main
set "PUSH_EXIT=%ERRORLEVEL%"

echo.>> "%LOG_FILE%"
echo Push exit code: %PUSH_EXIT%>> "%LOG_FILE%"

echo.
if "%PUSH_EXIT%"=="0" (
  echo Push succeeded. Refresh the GitHub repository page.
  echo Push succeeded.>> "%LOG_FILE%"
) else (
  echo Push failed. Please send Codex a screenshot of this window, or the push-log.txt file.
  echo Push failed.>> "%LOG_FILE%"
)
echo.
echo Log file:
echo %LOG_FILE%
echo.
pause
