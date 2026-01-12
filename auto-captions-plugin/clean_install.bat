@echo off
setlocal EnableDelayedExpansion

echo ===================================================
echo      Auto Captions Plugin - Clean Install Tool
echo ===================================================
echo.

:: 1. Define Paths
set "CURRENT_DIR=%~dp0"
:: Remove trailing slash
set "CURRENT_DIR=%CURRENT_DIR:~0,-1%"

set "UserExtPath=%APPDATA%\Adobe\CEP\extensions"
set "SysExtPath=C:\Program Files (x86)\Common Files\Adobe\CEP\extensions"

echo [1/4] Scanning for legacy versions...

:: 2. Cleanup User Extensions
if exist "%UserExtPath%\com.yourcompany.autocaptions" (
    echo    - Found legacy: com.yourcompany.autocaptions. Deleting...
    rmdir /s /q "%UserExtPath%\com.yourcompany.autocaptions"
)
if exist "%UserExtPath%\AutoCaptions_OLD" (
    echo    - Found legacy: AutoCaptions_OLD. Deleting...
    rmdir /s /q "%UserExtPath%\AutoCaptions_OLD"
)
if exist "%UserExtPath%\auto-captions-plugin" (
    echo    - Found existing symlink: auto-captions-plugin. Removing to refresh...
    rmdir /s /q "%UserExtPath%\auto-captions-plugin"
)

:: 3. Cleanup System Extensions (Requires Admin, best effort)
if exist "%SysExtPath%\AutoCaptions_DISABLED" (
    echo    - Found legacy system folder: AutoCaptions_DISABLED
    echo      (Note: If this fails, run as Admin)
    rmdir /s /q "%SysExtPath%\AutoCaptions_DISABLED"
)

echo.
echo [2/4] Symlinking current project...
echo    - Source: %CURRENT_DIR%
echo    - Target: %UserExtPath%\com.autocaptions.v2

:: Create Symlink (Mklink requires folder valid)
:: Using /J (Junction) is often safer/easier for extensions without admin rights than /D
if exist "%UserExtPath%\com.autocaptions.v2" (
    rmdir /s /q "%UserExtPath%\com.autocaptions.v2"
)

mklink /J "%UserExtPath%\com.autocaptions.v2" "%CURRENT_DIR%"

if %ERRORLEVEL% NEQ 0 (
    echo    [ERROR] Failed to create link. Try running as Administrator.
    pause
    exit /b
)

echo.
echo [3/4] configuring Debug Mode...
:: Set PlayerDebugMode just in case
reg add "HKEY_CURRENT_USER\Software\Adobe\CSXS.11" /v PlayerDebugMode /t REG_SZ /d 1 /f >nul 2>&1
reg add "HKEY_CURRENT_USER\Software\Adobe\CSXS.10" /v PlayerDebugMode /t REG_SZ /d 1 /f >nul 2>&1
reg add "HKEY_CURRENT_USER\Software\Adobe\CSXS.9" /v PlayerDebugMode /t REG_SZ /d 1 /f >nul 2>&1

echo.
echo [4/4] Verifying .debug file...
if not exist "%CURRENT_DIR%\.debug" (
    echo    - Creating .debug file...
    echo ^<ExtensionList^>^<Extension Id="com.autocaptions.v2"^>^<HostList^>^<Host Name="PHXS" Port="8088"/^>^<Host Name="AEFT" Port="8088"/^>^<Host Name="PPRO" Port="8088"/^>^<Host Name="IDSN" Port="8088"/^>^<Host Name="AUDT" Port="8088"/^>^<Host Name="FLPR" Port="8088"/^>^</HostList^>^</Extension^>^</ExtensionList^> > "%CURRENT_DIR%\.debug"
) else (
    echo    - .debug file exists.
)

echo.
echo ===================================================
echo      Deep Clean & Install Complete!
echo ===================================================
echo.
echo Please restart After Effects now.
:: pause
