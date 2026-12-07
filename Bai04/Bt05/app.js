const express = require('express');
const path = require('path');
const bookRoutes = require('./routes/bookRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Cấu hình Pug
app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));

// Middleware đọc dữ liệu từ form
app.use(express.urlencoded({ extended: true }));

// Middleware phục vụ CSS
app.use(express.static(path.join(__dirname, 'public')));

// Middleware ghi nhật ký truy cập
app.use((req, res, next) => {
  const time = new Date().toLocaleString('vi-VN');

  console.log(
    `[${time}] ${req.method} ${req.originalUrl}`
  );

  next();
});

// Trang chủ chuyển đến danh sách sách
app.get('/', (req, res) => {
  res.redirect('/books');
});

// Sử dụng routes
app.use('/books', bookRoutes);

// Middleware xử lý đường dẫn không tồn tại
app.use((req, res, next) => {
  const error = new Error('Đường dẫn bạn truy cập không tồn tại.');
  error.status = 404;
  next(error);
});

// Middleware xử lý lỗi chung
app.use((err, req, res, next) => {
  console.error('Lỗi ứng dụng:', err.message);

  const statusCode = err.status || 500;

  res.status(statusCode).render('error', {
    title: 'Có lỗi xảy ra',
    statusCode,
    message: statusCode === 500
      ? 'Đã xảy ra lỗi máy chủ. Vui lòng thử lại sau.'
      : err.message
  });
});

// Khởi chạy server
app.listen(PORT, () => {
  console.log(`Server đang chạy tại: http://localhost:${PORT}`);
});