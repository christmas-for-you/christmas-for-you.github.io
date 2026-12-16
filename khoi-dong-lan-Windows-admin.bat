@echo off
chcp 65001 >nul
echo ==================================================
echo   Xứ sở Giáng sinh · Mở cổng tường lửa và khởi động qua LAN (HTTP)
echo ==================================================
echo.
echo [1/3] Đang mở cổng TCP 5173 / 4173 trên tường lửa Windows...
netsh advfirewall firewall delete rule name="ChristmasWonderland-5173" >nul 2>&1
netsh advfirewall firewall delete rule name="ChristmasWonderland-4173" >nul 2>&1
netsh advfirewall firewall add rule name="ChristmasWonderland-5173" dir=in action=allow protocol=TCP localport=5173 >nul 2>&1
netsh advfirewall firewall add rule name="ChristmasWonderland-4173" dir=in action=allow protocol=TCP localport=4173 >nul 2>&1
if %errorlevel%==0 (
  echo [OK] Cổng tường lửa 5173 / 4173 đã mở!
) else (
  echo [Gợi ý] Nhấp chuột phải và chọn chạy với quyền quản trị để mở cổng tường lửa.
)
echo.
echo [2/3] Địa chỉ LAN của máy
for /f "tokens=2 delims=:" %%a in ('ipconfig ^| findstr /i "IPv4"') do echo       http://%%a:5173/
echo.
echo [3/3] Đang khởi động dịch vụ Vite qua LAN...
if not exist node_modules (
  call npm install
)
call npm run dev
pause
