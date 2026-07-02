@echo off
echo.
echo ========================================
echo   PVC Solutions HN — Servidor Local
echo ========================================
echo.
echo Abriendo el sistema en tu navegador...
echo Para cerrar, cierra esta ventana.
echo.

REM Try Python 3
python -m http.server 3000 2>nul
if %errorlevel%==0 goto done

REM Try Python 2
python2 -m SimpleHTTPServer 3000 2>nul
if %errorlevel%==0 goto done

REM Try Node/npx
npx serve -l 3000 2>nul
if %errorlevel%==0 goto done

echo ERROR: No se encontro Python ni Node.js.
echo Instala Python desde https://python.org
pause

:done
