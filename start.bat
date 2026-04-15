@echo off
setlocal

cd /d "%~dp0"

if not exist node_modules (
  echo Installing dependencies...
  call npm install
  if errorlevel 1 (
    echo.
    echo Dependency installation failed.
    pause
    exit /b 1
  )
)

echo Starting Velnox development server...
start "Velnox Dev Server" /D "%~dp0" npm run dev

timeout /t 3 /nobreak >nul
start "" "http://localhost:5173"
echo.
echo Browser opened. Keep the dev server window running.

endlocal
