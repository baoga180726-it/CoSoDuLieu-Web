@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo Dang khoi dong ITlab Web tai http://127.0.0.1:3000 ...
start "" "http://127.0.0.1:3000"
node server.js
