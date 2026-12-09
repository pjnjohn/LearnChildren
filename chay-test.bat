@echo off
chcp 65001 >nul
rem Kiem thu tich hop: mo tung tro choi tren co iPad va dien thoai, kiem tra loi.
rem Can Node 22+ va Google Chrome. Chay: chay-test.bat   hoac   chay-test.bat games
cd /d "%~dp0"
node tests\integration.mjs %*
pause
