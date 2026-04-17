@echo off
SETLOCAL EnableDelayedExpansion

echo ===================================================
echo   TESSILA OPERATIONAL INTELLIGENCE [V2.5 FULL-SYNC]
echo   SYSTEM STATUS: INITIALIZING ALL CORES
echo ===================================================
echo.

:: 1. PREREQUISITE CHECK
echo [1/4] Checking Dashboard Dependencies...
IF NOT EXIST "dashboard\node_modules" (
    echo [SYSTEM] Node modules missing. Installing...
    cd dashboard
    call npm install
    cd ..
)

:: 2. OLLAMA SERVER CHECK
echo [2/4] Verifying AI Service (Ollama)...
netstat -ano | findstr :11434 >nul
if %ERRORLEVEL% NEQ 0 (
    echo [SYSTEM] AI Service not running. Launching background worker...
    :: Start Ollama minimized
    start /min "" ollama serve
    echo [SYSTEM] Waiting for AI heartbeat...
    timeout /t 8 /nobreak >nul
) else (
    echo [SYSTEM] AI Service is already ACTIVE.
)

:: 3. MODEL PREPARATION
echo [3/4] Optimizing Intelligence Model (llama3.2:1b)...
:: We use 1b for maximum stability and speed
start /wait "" ollama pull llama3.2:1b
echo [SYSTEM] Intelligence Core is READY.

:: 4. DASHBOARD LAUNCH
echo [4/4] Activating Control Interface...
cd dashboard
start http://localhost:3000
echo ===================================================
echo   SYSTEM ONLINE: http://localhost:3000
echo   AI AGENT: ACTIVE
echo ===================================================
npm run dev

pause
