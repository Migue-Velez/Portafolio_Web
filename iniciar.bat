@echo off
rem Levanta el portafolio en local y lo abre en el navegador.
rem Uso: doble clic, o ".\iniciar.bat" desde una terminal. Ctrl+C para detenerlo.
setlocal
cd /d "%~dp0"
set PUERTO=3005

if not exist node_modules (
  echo Instalando dependencias, esto tarda un momento...
  call npm install || goto :error
)

echo.
echo Portafolio en http://localhost:%PUERTO%  (Ctrl+C para detener)
echo.

rem Abre el navegador unos segundos despues, cuando el servidor ya responde.
start "" /b cmd /c "ping -n 6 127.0.0.1 >nul & start http://localhost:%PUERTO%"

call npm run dev -- -p %PUERTO%
goto :eof

:error
echo No se pudieron instalar las dependencias.
pause
exit /b 1
