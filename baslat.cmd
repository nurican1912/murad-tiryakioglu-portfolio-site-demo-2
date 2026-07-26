@echo off
setlocal
cd /d "%~dp0"

set "PROJECT_NODE_DIR=C:\Program Files\nodejs"
set "PROJECT_NODE=%PROJECT_NODE_DIR%\node.exe"
set "PROJECT_NPM=%PROJECT_NODE_DIR%\npm.cmd"

if not exist "%PROJECT_NODE%" (
  for /d %%D in ("%LOCALAPPDATA%\OpenAI\Codex\runtimes\cua_node\*") do (
    if exist "%%~fD\bin\node.exe" set "PROJECT_NODE=%%~fD\bin\node.exe"
  )
)

if not exist "%PROJECT_NODE%" (
  echo.
  echo HATA: Node.js bulunamadi.
  echo Node.js LTS surumunu https://nodejs.org/ adresinden kurun.
  echo.
  pause
  exit /b 1
)

if not exist "%~dp0node_modules" (
  if not exist "%PROJECT_NPM%" (
    echo.
    echo HATA: Bagimliliklari kurmak icin Node.js LTS ve npm gerekiyor.
    echo https://nodejs.org/ adresinden LTS surumunu kurun.
    echo.
    pause
    exit /b 1
  )
  echo Bagimliliklar kuruluyor...
  call "%PROJECT_NPM%" install
  if errorlevel 1 (
    pause
    exit /b 1
  )
)

echo.
echo Plan 2 demo baslatiliyor: http://localhost:3001/tr
echo Durdurmak icin Ctrl+C tuslarina basin.
echo.
"%PROJECT_NODE%" "%~dp0node_modules\next\dist\bin\next" dev --port 3001

endlocal
