# Niên hạn và xem tướng 2027

Trang tĩnh, chạy được ngay trên GitHub Pages, không cần cài đặt.

- `index.html`: khung trang
- `style.css`: giao diện
- `du-lieu.js`: dữ liệu niên hạn theo năm sinh
- `nien-han.js`: mục Niên hạn, ô nhập, đếm ngược Tết
- `xem-tuong.js`: mục Xem tướng (ảnh được xử lý trên máy người dùng)
- `app.js`: menu, lưu lượt xem, tự cập nhật
- Các file `.webp`: họa tiết xuân

## Bật trang
Settings > Pages > Source: Deploy from a branch > `main` / `(root)` > Save.

## Mỗi lần sửa
Tăng số trong `version.txt`, và đổi `data-v` cùng các `?v=` trong `index.html` thành đúng số đó. Trang người dùng đang mở sẽ tự cập nhật.
