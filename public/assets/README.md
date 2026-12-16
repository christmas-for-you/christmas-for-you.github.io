# Thêm mô hình 3D (.glb) và ảnh môi trường 360° (.hdr)

Có thể thay thế hoặc bổ sung tài nguyên bằng cách sửa `public/assets/manifest.json`.

## Bầu trời đêm và phản chiếu

1. Đổi tên ảnh HDR tải từ Poly Haven hoặc Poliigon thành `sky.hdr` và đặt vào `public/assets/`.
2. Đặt `hdri.enabled` thành `true` rồi tải lại trang. Ứng dụng dùng `RGBELoader` và `PMREMGenerator` để tạo bầu trời và phản chiếu trên kim loại, kính và hồ băng.

## Mô hình 3D

1. Đặt tệp `.glb` từ Sketchfab hoặc Blender vào thư mục này. Bạn có thể dùng cây thông, nhà gỗ hoặc động vật có hoạt ảnh khung xương.
2. Trong mảng `models`, đặt `file` theo tên tệp và bật `enabled` cho mục tương ứng. Điều chỉnh chiều cao `targetHeight`, vị trí `position` và góc xoay `rotationY` nếu cần. Ứng dụng tự chỉnh kích thước, bóng mềm, phản chiếu PBR và phát hoạt ảnh có sẵn.
