# Quy tắc làm việc cho AI

1. **Giới hạn phạm vi sửa file**: Chỉ sửa các file trực tiếp liên quan đến yêu cầu. Không tự ý xóa code, đổi cấu trúc thư mục, hoặc cài thêm package khi chưa được đồng ý.
2. **Tách biệt game và server**: Code game (Phaser) đặt trong `myapp/src/` (khởi đầu từ `main.ts`, tách các màn chơi vào `myapp/src/scenes/`). Không sửa `myapp/src/app.ts` (Express server) trừ khi được yêu cầu rõ ràng.
3. **Kiểm tra sau khi sửa**: Sau mỗi lần sửa code, chạy `npm run build` trong `myapp/` và xác nhận không có lỗi rồi mới báo hoàn tất.