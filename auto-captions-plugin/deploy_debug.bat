@echo off
setlocal

echo ===================================================
echo   Auto Captions - Force Deploy (Debug Mode)
echo ===================================================

set "SOURCE_DIR=%~dp0"
set "SOURCE_DIR=%SOURCE_DIR:~0,-1%"
set "TARGET_DIR=%APPDATA%\Adobe\CEP\extensions\com.yourcompany.autocaptions"

echo.
echo [1/3] Clearing old files...
if exist "%TARGET_DIR%" (
    rmdir /s /q "%TARGET_DIR%"
)

echo.
echo [2/3] Copying new files...
mkdir "%TARGET_DIR%"

:: RoboCopy for robust copying (excludes node_modules to save time/space if possible, but we need them for backend?)
:: Actually, we need node_modules for the server if we run it from there? 
:: Wait, the server runs from the PROJECT folder (`start_server.bat`), NOT the extension folder.
:: The Client (CEP) only needs HTML/JS/CSS/JSX.
:: Use xcopy for simplicity. 

xcopy "%SOURCE_DIR%\CSXS" "%TARGET_DIR%\CSXS\" /E /I /Y
xcopy "%SOURCE_DIR%\host" "%TARGET_DIR%\host\" /E /I /Y
xcopy "%SOURCE_DIR%\jsx" "%TARGET_DIR%\jsx\" /E /I /Y
xcopy "%SOURCE_DIR%\.debug" "%TARGET_DIR%\" /Y

echo.
echo [3/3] Deployment Configured.
echo.
echo NOTE: Since this is a COPY, if you change code, you must run this script again.
echo (Or rely on the symlink if you ever get it working).
echo.
echo ===================================================
echo   Ready. Restart After Effects.
echo ===================================================
pause
