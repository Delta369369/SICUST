@echo off
cd /d "%~dp0"
if not exist .venv\Scripts\python.exe python -m venv .venv
if errorlevel 1 goto falha
if not exist .venv\pronto (
.venv\Scripts\python.exe -m pip install -r requirements.txt
if errorlevel 1 goto falha
echo ok > .venv\pronto
)
.venv\Scripts\python.exe run.py
if not errorlevel 1 exit /b
:falha
echo Verifique o erro acima. Requer Python 3.12 e internet na instalacao inicial.
pause
