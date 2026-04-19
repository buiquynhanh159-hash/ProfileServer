# ProfileServer

Trang profile cá nhân của Bùi Quỳnh Anh, gồm:
- Profile page đẹp và nhẹ
- Hiệu ứng bướm bay
- Nút `Tặng Quà` với pháo hoa
- Form gửi lời nhắn và gửi vào Telegram

## Cách setup

1. Cài Node.js
2. Chạy:
   ```bash
   cd ProfileServer
   npm install
   npm start
   ```
3. Mở `http://localhost:3000`

## Biến môi trường Telegram

Để gửi tin nhắn vào Telegram, đặt:
- `TELEGRAM_TOKEN`
- `TELEGRAM_CHAT_ID`

## Tạo repo GitHub

1. Tạo repo mới trên GitHub
2. Tải lên các file trong `ProfileServer`
3. Nếu dùng git local, chạy:
   ```bash
   git init
   git add .
   git commit -m "Init ProfileServer project"
   git remote add origin https://github.com/<username>/<repo>.git
   git push -u origin main
   ```

## Deploy

Tốt nhất deploy lên Render hoặc Railway để có public link và dùng Telegram backend an toàn.
