
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Cấu hình Pug
app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));

// Middleware đọc dữ liệu biểu mẫu
app.use(express.urlencoded({ extended: true }));

// Middleware phục vụ file CSS
app.use(express.static(path.join(__dirname, 'public')));

// Hàm xác định xếp loại học tập
function xepLoai(diemTrungBinh) {
  if (diemTrungBinh >= 8.0) {
    return 'Giỏi';
  } else if (diemTrungBinh >= 6.5) {
    return 'Khá';
  } else if (diemTrungBinh >= 5.0) {
    return 'Trung bình';
  } else if (diemTrungBinh >= 3.5) {
    return 'Yếu';
  } else {
    return 'Kém';
  }
}

// Middleware ghi nhận thời gian truy cập
app.use((req, res, next) => {
  console.log(
    `[${new Date().toLocaleString('vi-VN', {
      timeZone: 'Asia/Ho_Chi_Minh'
    })}] ${req.method} ${req.originalUrl}`
  );

  next();
});

// ======================================
// 1. TRANG CHỦ - HIỂN THỊ BIỂU MẪU
// ======================================
app.get('/', (req, res) => {
  res.status(200).render('index', {
    title: 'Tính điểm học tập',
    error: null,
    formData: {
      hoTen: '',
      diemThuongXuyen: '',
      diemGiuaKy: '',
      diemCuoiKy: ''
    }
  });
});

// ======================================
// 2. XỬ LÝ DỮ LIỆU BẰNG PHƯƠNG THỨC POST
// ======================================
app.post('/tinh-diem', (req, res, next) => {
  try {
    const {
      hoTen,
      diemThuongXuyen,
      diemGiuaKy,
      diemCuoiKy
    } = req.body;

    const formData = {
      hoTen: hoTen || '',
      diemThuongXuyen: diemThuongXuyen || '',
      diemGiuaKy: diemGiuaKy || '',
      diemCuoiKy: diemCuoiKy || ''
    };

    // Kiểm tra họ tên
    if (!hoTen || !hoTen.trim()) {
      return res.status(400).render('index', {
        title: 'Tính điểm học tập',
        error: 'Vui lòng nhập họ và tên sinh viên.',
        formData
      });
    }

    // Chuyển điểm sang kiểu số
    const diemTX = Number(diemThuongXuyen);
    const diemGK = Number(diemGiuaKy);
    const diemCK = Number(diemCuoiKy);

    // Kiểm tra dữ liệu điểm có hợp lệ hay không
    const cacDiem = [
      { ten: 'Điểm thường xuyên', giaTri: diemTX, duLieu: diemThuongXuyen },
      { ten: 'Điểm giữa kỳ', giaTri: diemGK, duLieu: diemGiuaKy },
      { ten: 'Điểm cuối kỳ', giaTri: diemCK, duLieu: diemCuoiKy }
    ];

    for (const diem of cacDiem) {
      if (
        diem.duLieu === undefined ||
        String(diem.duLieu).trim() === '' ||
        !Number.isFinite(diem.giaTri) ||
        diem.giaTri < 0 ||
        diem.giaTri > 10
      ) {
        return res.status(400).render('index', {
          title: 'Tính điểm học tập',
          error: `${diem.ten} phải là số từ 0 đến 10.`,
          formData
        });
      }
    }

    // Tính điểm trung bình theo trọng số
    const diemTrungBinh =
      diemTX * 0.2 +
      diemGK * 0.3 +
      diemCK * 0.5;

    // Làm tròn đến hai chữ số thập phân
    const ketQua = Number(diemTrungBinh.toFixed(2));

    // Xác định xếp loại
    const loai = xepLoai(ketQua);

    // Hiển thị kết quả
    res.status(200).render('result', {
      title: 'Kết quả học tập',
      hoTen: hoTen.trim(),
      diemTX,
      diemGK,
      diemCK,
      diemTrungBinh: ketQua,
      xepLoai: loai
    });

  } catch (error) {
    next(error);
  }
});

// ======================================
// 3. XỬ LÝ ĐƯỜNG DẪN KHÔNG TỒN TẠI
// ======================================
app.use((req, res, next) => {
  const error = new Error('Không tìm thấy trang bạn yêu cầu.');
  error.status = 404;
  next(error);
});

// ======================================
// 4. MIDDLEWARE XỬ LÝ LỖI
// ======================================
app.use((err, req, res, next) => {
  console.error('Đã xảy ra lỗi:', err.message);

  const statusCode = err.status || 500;

  res.status(statusCode).render('error', {
    title: 'Thông báo lỗi',
    statusCode,
    message: statusCode === 404
      ? 'Trang bạn tìm kiếm không tồn tại.'
      : 'Đã xảy ra lỗi trong quá trình xử lý. Vui lòng thử lại.'
  });
});

// ======================================
// 5. KHỞI ĐỘNG MÁY CHỦ
// ======================================
app.listen(PORT, () => {
  console.log('====================================');
  console.log('ỨNG DỤNG TÍNH ĐIỂM HỌC TẬP');
  console.log(`Máy chủ đang chạy tại: http://localhost:${PORT}`);
  console.log('Ứng dụng đã sẵn sàng hoạt động!');
  console.log('====================================');
});
