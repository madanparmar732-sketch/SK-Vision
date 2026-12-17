@echo off
cd /d "%~dp0"
where py >nul 2>&1
if errorlevel 1 goto python
start "" "http://127.0.0.1:8723/"
py -3 -m http.server 8723 --bind 127.0.0.1
pause
exit /b
:python
where python >nul 2>&1
if errorlevel 1 (
 echo Install Python 3 first.
 pause
 exit /b
)
start "" "http://127.0.0.1:8723/"
python -m http.server 8723 --bind 127.0.0.1
pause
