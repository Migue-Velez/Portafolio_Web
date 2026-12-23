@echo off
rem Detiene el portafolio levantado con iniciar.bat (lo que escuche en el puerto 3005).
rem Uso: doble clic, o ".\detener.bat" desde una terminal.
setlocal
set PUERTO=3005
set ENCONTRADO=0

for /f "tokens=5" %%p in ('netstat -ano ^| findstr /r /c:":%PUERTO% .*LISTENING"') do (
  if not "%%p"=="0" (
    set ENCONTRADO=1
    taskkill /PID %%p /T /F >nul 2>&1
  )
)

if "%ENCONTRADO%"=="1" (
  echo Portafolio detenido: puerto %PUERTO% liberado.
) else (
  echo El portafolio no estaba corriendo en el puerto %PUERTO%.
)

rem Si se abrio con doble clic, deja ver el mensaje antes de cerrar la ventana.
echo %cmdcmdline% | findstr /i /c:"/c" >nul && ping -n 4 127.0.0.1 >nul
exit /b 0
