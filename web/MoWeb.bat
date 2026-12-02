@echo off
chcp 65001 >nul
cd /d "%~dp0"
if not exist "node_modules" (
  echo Lan dau chay: dang cai dat thu vien ket noi SQL Server...
  call npm install --no-audit --no-fund
)
echo Dang khoi dong ITlab Web tai http://127.0.0.1:3000 ...
start "" "http://127.0.0.1:3000"
node server.js
pause
