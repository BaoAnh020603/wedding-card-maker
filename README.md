# 💒 Wedding Card Maker - Ứng Dụng Tạo Thiệp Cưới

Ứng dụng web toàn diện cho phép người dùng tự thiết kế và tạo thiệp cưới theo sở thích cá nhân.

## 🎯 Tính Năng Chính

- ✅ Đăng ký/Đăng nhập người dùng
- ✅ Danh sách mẫu thiệp đa dạng
- ✅ Chỉnh sửa văn bản (font, màu, kích thước)
- ✅ Upload và quản lý hình ảnh
- ✅ Thay đổi màu nền
- ✅ Undo/Redo
- ✅ Lưu và quản lý thiệp
- ✅ Tải xuống thiệp (PNG)
- ✅ Responsive design

## 🛠 Công Nghệ Sử Dụng

### Backend
- Node.js + Express
- MongoDB + Mongoose
- JWT Authentication
- Cloudinary (image storage)
- Bcrypt (password hashing)

### Frontend
- React.js
- React Router
- Axios
- HTML2Canvas (export image)
- Lucide Icons

## 📋 Yêu Cầu Hệ Thống

- Node.js >= 14.x
- MongoDB >= 4.x
- NPM hoặc Yarn

## 🚀 Cài Đặt và Chạy

### 1. Clone Repository
```bash
git clone (https://github.com/BaoAnh020603/wedding-card-maker.git)
cd wedding-card-maker
```

### 2. Cài Đặt Backend
```bash
cd backend
npm install
```

### 3. Cấu Hình Backend

Tạo file `.env` trong thư mục `backend`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/wedding-card-maker
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
CLOUDINARY_CLOUD_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_key
CLOUDINARY_API_SECRET=your_cloudinary_secret
```

**Lấy Cloudinary credentials:**
1. Đăng ký tài khoản tại https://cloudinary.com
2. Vào Dashboard để lấy Cloud Name, API Key, API Secret

### 4. Khởi Động MongoDB
```bash
# Windows (nếu cài MongoDB local)
mongod

# Mac/Linux
sudo systemctl start mongodb
```

### 5. Seed Dữ Liệu Mẫu (Templates)
```bash
cd backend
npm run seed
```

### 6. Chạy Backend
```bash
# Development mode
npm run dev

# Production mode
npm start
```

Backend sẽ chạy tại: `http://localhost:5000`

### 7. Cài Đặt Frontend
```bash
cd ../frontend
npm install
```

### 8. Cấu Hình Frontend

Tạo file `.env` trong thư mục `frontend`:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

### 9. Chạy Frontend
```bash
npm start
```

Frontend sẽ chạy tại: `http://localhost:3000`

## 📁 Cấu Trúc Thư Mục
```
wedding-card-maker/
├── backend/
│   ├── src/
│   │   ├── config/          # Database config
│   │   ├── models/          # MongoDB models
│   │   ├── routes/          # API routes
│   │   ├── controllers/     # Business logic
│   │   ├── middleware/      # Auth, upload middleware
│   │   ├── seedTemplates.js # Seed script
│   │   └── server.js        # Entry point
│   ├── package.json
│   └── .env
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Auth/
│   │   │   ├── Templates/
│   │   │   ├── Editor/
│   │   │   ├── Dashboard/
│   │   │   ├── Navbar/
│   │   │   └── Home/
│   │   ├── context/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── index.js
│   ├── package.json
│   └── .env
│
└── README.md
```

## 🔐 API Endpoints

### Authentication
- `POST /api/auth/register` - Đăng ký
- `POST /api/auth/login` - Đăng nhập
- `GET /api/auth/me` - Lấy thông tin user

### Templates
- `GET /api/templates` - Lấy tất cả templates
- `GET /api/templates/:id` - Lấy template theo ID
- `POST /api/templates` - Tạo template mới

### Cards
- `POST /api/cards` - Tạo card mới
- `GET /api/cards` - Lấy tất cả cards của user
- `GET /api/cards/:id` - Lấy card theo ID
- `PUT /api/cards/:id` - Cập nhật card
- `DELETE /api/cards/:id` - Xóa card
- `POST /api/cards/upload` - Upload image

## 🎨 Hướng Dẫn Sử Dụng

### 1. Đăng Ký Tài Khoản
- Truy cập trang chủ và click "Đăng ký"
- Điền thông tin: Tên, Email, Mật khẩu
- Click "Đăng ký" để hoàn tất

### 2. Chọn Mẫu Thiệp
- Sau khi đăng nhập, duyệt danh sách mẫu thiệp
- Có thể lọc theo danh mục hoặc tìm kiếm
- Click "Xem & Chỉnh sửa" để bắt đầu

### 3. Chỉnh Sửa Thiệp

**Văn bản:**
- Click vào phần văn bản muốn chỉnh sửa
- Thay đổi nội dung, font chữ, màu sắc, cỡ chữ
- Điều chỉnh vị trí bằng các trường X, Y

**Hình ảnh:**
- Click tab "Hình ảnh"
- Chọn ảnh muốn thay đổi
- Click "Chọn ảnh mới" để upload
- Điều chỉnh kích thước và vị trí

**Nền:**
- Click tab "Nền"
- Chọn màu nền từ bảng màu hoặc nhập mã màu

### 4. Lưu và Tải Xuống
- Click "Lưu" để lưu tiến trình
- Click "Tải xuống" để export thiệp dạng PNG
- Vào "Thiệp của tôi" để quản lý các thiệp đã tạo

## 🐛 Troubleshooting

### Lỗi MongoDB Connection
```bash
# Kiểm tra MongoDB đang chạy
mongosh
# hoặc
mongo

# Nếu không chạy, khởi động lại
sudo systemctl start mongodb
```

### Lỗi Port đã được sử dụng
```bash
# Thay đổi PORT trong file .env
# Backend: PORT=5001
# Frontend: tự động chọn port khác khi chạy npm start
```

### Lỗi CORS
- Đảm bảo backend đang chạy
- Kiểm tra `REACT_APP_API_URL` trong frontend/.env

### Lỗi Upload Image
- Kiểm tra Cloudinary credentials trong backend/.env
- Đảm bảo kết nối internet ổn định

## 📝 TODO - Tính Năng Mở Rộng

- [ ] Thêm nhiều mẫu thiệp hơn
- [ ] Hỗ trợ nhiều ngôn ngữ
- [ ] Chia sẻ thiệp qua email
- [ ] In thiệp trực tiếp
- [ ] Template premium
- [ ] Thêm sticker, icon trang trí
- [ ] Lịch sử chỉnh sửa chi tiết
- [ ] Export PDF
- [ ] Tích hợp thanh toán

## 🤝 Đóng Góp

Mọi đóng góp đều được chào đón! Vui lòng:
1. Fork repository
2. Tạo branch mới (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Tạo Pull Request

## 📄 License

MIT License - Xem file LICENSE để biết thêm chi tiết

## 👥 Tác Giả

- Nguyễn Nhật Bảo Anh
- Email: baoanh020603@gmail.com

## 🙏 Cảm Ơn

- MongoDB
- React
- Express
- Cloudinary
- Lucide Icons
