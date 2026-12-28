@echo off
chcp 65001 >nul
echo ============================================================
echo   해아림한의원 대구본점 치료후기 즉시 동기화 (healim.com/5-3)
echo ============================================================
echo.
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "d:\healim-daegu\scripts\run_local_review_sync.ps1"
echo.
echo [최근 동기화 로그]
powershell.exe -NoProfile -Command "Get-Content 'd:\healim-daegu\scripts\sync_reviews.log' -Tail 12 -Encoding UTF8"
echo.
pause
