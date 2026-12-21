@echo off
setlocal
cd /d "%~dp0"
if exist ".venv\Scripts\python.exe" goto instalar
echo Preparando o SICUST...
py -3.12 -c "import sys; assert sys.maxsize > 2**32" >nul 2>&1
if errorlevel 1 goto verificar
py -3.12 -m venv .venv
if errorlevel 1 goto falha
goto instalar

:verificar
python -c "import sys; assert sys.version_info[:2] == (3,12) and sys.maxsize > 2**32" >nul 2>&1
if errorlevel 1 goto ausente
python -m venv .venv
if errorlevel 1 goto falha

:instalar
if exist ".venv\pronto" goto executar
if exist "pacotes\*.whl" (
    .venv\Scripts\python.exe -m pip install --no-index --find-links=pacotes -r requirements.txt
) else (
    .venv\Scripts\python.exe -m pip install -r requirements.txt
)
if errorlevel 1 goto falha
echo ok > .venv\pronto

:executar
.venv\Scripts\python.exe run.py
if not errorlevel 1 exit /b
:falha
echo Verifique o erro acima. Mantenha todos os arquivos na pasta extraida.
pause
exit /b 1

:ausente
echo Instale o Python 3.12 de 64 bits para Windows e marque "Add Python to PATH".
echo Depois abra Iniciar.bat novamente.
pause
exit /b 1
