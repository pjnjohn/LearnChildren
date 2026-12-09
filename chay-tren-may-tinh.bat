@echo off
cd /d "%~dp0"
echo.
echo ===== BE HOC VUI =====
echo Tren iPad (cung Wi-Fi), mo Safari va go dia chi:
for /f "tokens=2 delims=:" %%a in ('ipconfig ^| findstr /c:"IPv4"') do for /f "tokens=1" %%b in ("%%a") do echo     http://%%b:8000
echo.
echo (Neu Windows hoi tuong lua / firewall, bam "Allow")
echo Dong cua so nay de tat.
echo.
python -m http.server 8000
pause
