#!/usr/bin/env bash
set -e
echo "=================================================="
echo "  Xứ sở Giáng sinh · macOS / Linux Khởi động qua LAN"
echo "=================================================="
if [ ! -d "node_modules" ]; then
  npm install
fi
echo "Nếu thiết bị trong LAN chưa truy cập được, hãy mở cổng TCP 5173 trên tường lửa và kiểm tra bộ định tuyến đã tắt chế độ cách ly AP."
npm run dev
