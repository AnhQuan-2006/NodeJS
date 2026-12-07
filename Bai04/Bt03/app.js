
const express = require('express');
const session = require('express-session');

const app = express();
const PORT = process.env.PORT || 3000;

// Mã truy cập quản trị giả lập
const ADMIN_CODE = '123456';

// Biến lưu tổng số lượt truy cập
let totalRequests = 0;

// Thống kê lượt truy cập theo phương thức HTTP
let methodStats = {
  GET: 0,
  POST: 0,
  PUT: 0,
  DELETE: 0,
  OTHER: 0
};

// Middleware đọc dữ liệu từ biểu mẫu
app.use(express.urlencoded({ extended: true }));

// Cấu hình session để lưu trạng thái đăng nhập
app.use(
  session({
    secret: 'bi-mat-he-thong-giam-sat',
    resave: false,
    saveUninitialized: false
  })
);

// Middleware ghi nhật ký và đếm lượt truy cập
app.use((req, res, next) => {
  const time = new Date().toLocaleString('vi-VN', {
    timeZone: 'Asia/Ho_Chi_Minh'
  });

  totalRequests++;

  if (methodStats[req.method] !== undefined) {
    methodStats[req.method]++;
  } else {
    methodStats.OTHER++;
  }

  console.log('====================================');
  console.log('THÔNG TIN TRUY CẬP');
  console.log('Thời gian:', time);
  console.log('Phương thức:', req.method);
  console.log('Đường dẫn:', req.originalUrl);
  console.log('Tổng lượt truy cập:', totalRequests);
  console.log('====================================');

  next();
});

// Middleware phục vụ các file tĩnh trong thư mục public
app.use(express.static('public'));

// Hàm tạo giao diện HTML dùng chung
function renderPage(title, content) {
  return `
    <!DOCTYPE html>
    <html lang="vi">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>${title}</title>
      <link rel="stylesheet" href="/style.css">
    </head>

    <body>
      <header>
        <h1>HỆ THỐNG GIÁM SÁT TRUY CẬP</h1>
        <p>Theo dõi và quản lý hoạt động truy cập website</p>
      </header>

      <nav>
        <a href="/">Trang chủ</a>
        <a href="/news">Tin tức</a>
        <a href="/admin">Quản trị</a>
        <a href="/stats">Thống kê</a>
      </nav>

      <main>
        ${content}
      </main>

      <footer>
        <p>© 2026 - Hệ thống giám sát truy cập</p>
        <p>Sinh viên: Nguyễn Anh Quân - Lớp: CĐ-CNTT18A</p>
      </footer>
    </body>
    </html>
  `;
}

// Middleware kiểm tra quyền truy cập trang quản trị
function checkAdmin(req, res, next) {
  if (!req.session.isAdmin) {
    return res.status(403).send(
      renderPage(
        '403 - Không có quyền truy cập',
        `
          <section class="card">
            <h2>403 - Truy cập bị từ chối</h2>
            <p>Bạn chưa được cấp quyền truy cập trang quản trị.</p>
            <a class="button" href="/admin">Quay lại đăng nhập</a>
          </section>
        `
      )
    );
  }

  next();
}

// ==========================================
// 1. TRANG CHỦ
// ==========================================
app.get('/', (req, res) => {
  res.status(200).send(
    renderPage(
      'Trang chủ',
      `
        <section class="card">
          <h2>Chào mừng bạn đến với hệ thống!</h2>

          <p>
            Đây là website giám sát hoạt động truy cập
            được xây dựng bằng Node.js và Express.js.
          </p>

          <p>
            Hệ thống hỗ trợ ghi nhật ký truy cập,
            thống kê lượt truy cập và kiểm soát quyền quản trị.
          </p>

          <a class="button" href="/stats">
            Xem thống kê truy cập
          </a>
        </section>

        <section class="card">
          <h2>Thông tin sinh viên</h2>

          <p><strong>Họ và tên:</strong> Nguyễn Anh Quân</p>
          <p><strong>Lớp:</strong> CĐ-CNTT18A</p>
          <p><strong>Công nghệ:</strong> Node.js và Express.js</p>
          <p><strong>Đề tài:</strong> Xây dựng hệ thống giám sát truy cập</p>
        </section>
      `
    )
  );
});

// ==========================================
// 2. TRANG TIN TỨC
// ==========================================
app.get('/news', (req, res) => {
  res.status(200).send(
    renderPage(
      'Tin tức',
      `
        <section class="card">
          <h2>TIN TỨC CÔNG NGHỆ MỚI NHẤT</h2>

          <article class="news-item">
            <h3>1. Trí tuệ nhân tạo đang thay đổi thế giới</h3>
            <p>
              Trí tuệ nhân tạo (AI) đang được ứng dụng rộng rãi
              trong giáo dục, y tế, kinh doanh và đời sống.
              Công nghệ này giúp tự động hóa công việc,
              xử lý dữ liệu nhanh chóng và hỗ trợ con người
              đưa ra quyết định hiệu quả hơn.
            </p>
            <small>Chủ đề: Công nghệ AI</small>
          </article>

          <article class="news-item">
            <h3>2. Công nghệ bảo mật thông tin ngày càng quan trọng</h3>
            <p>
              Trong thời đại số, dữ liệu cá nhân và thông tin
              doanh nghiệp cần được bảo vệ an toàn.
              Các hệ thống bảo mật giúp ngăn chặn truy cập trái phép,
              phát hiện nguy cơ tấn công và bảo vệ dữ liệu người dùng.
            </p>
            <small>Chủ đề: An toàn thông tin</small>
          </article>

          <article class="news-item">
            <h3>3. Node.js trở thành nền tảng phổ biến trong phát triển web</h3>
            <p>
              Node.js cho phép lập trình viên sử dụng JavaScript
              để xây dựng ứng dụng phía máy chủ.
              Kết hợp với Express.js, việc tạo website,
              xây dựng API và quản lý yêu cầu HTTP trở nên thuận tiện hơn.
            </p>
            <small>Chủ đề: Lập trình web</small>
          </article>

          <article class="news-item">
            <h3>4. Điện toán đám mây hỗ trợ lưu trữ và triển khai ứng dụng</h3>
            <p>
              Điện toán đám mây giúp người dùng lưu trữ dữ liệu,
              quản lý máy chủ và triển khai website trên Internet.
              Các nền tảng hosting trực tuyến giúp lập trình viên
              dễ dàng đưa sản phẩm của mình đến với nhiều người dùng.
            </p>
            <small>Chủ đề: Điện toán đám mây</small>
          </article>

        </section>
      `
    )
  );
});


// ==========================================
// 3. TRANG ĐĂNG NHẬP QUẢN TRỊ
// ==========================================
app.get('/admin', (req, res) => {
  // Nếu đã đăng nhập thì chuyển đến trang quản trị
  if (req.session.isAdmin) {
    return res.redirect('/admin/dashboard');
  }

  res.status(200).send(
    renderPage(
      'Đăng nhập quản trị',
      `
        <section class="card login-card">
          <h2>Đăng nhập quản trị</h2>

          <p>
            Vui lòng nhập mã truy cập để sử dụng
            các chức năng quản trị hệ thống.
          </p>

          <form action="/admin/login" method="POST">
            <label for="code">Mã truy cập:</label>

            <input
              type="password"
              id="code"
              name="code"
              placeholder="Nhập mã truy cập"
              required
            >

            <button type="submit">Đăng nhập</button>
          </form>

          <p class="note">
            Mã truy cập thực hành: 123456
          </p>
        </section>
      `
    )
  );
});

// ==========================================
// 4. XỬ LÝ ĐĂNG NHẬP
// ==========================================
app.post('/admin/login', (req, res) => {
  const { code } = req.body;

  if (code === ADMIN_CODE) {
    req.session.isAdmin = true;

    return res.redirect('/admin/dashboard');
  }

  // Sai mã truy cập trả về HTTP 403
  res.status(403).send(
    renderPage(
      '403 - Sai mã truy cập',
      `
        <section class="card">
          <h2>403 - Truy cập bị từ chối</h2>

          <p>
            Mã truy cập không chính xác.
            Vui lòng kiểm tra và thử lại.
          </p>

          <a class="button" href="/admin">
            Quay lại đăng nhập
          </a>
        </section>
      `
    )
  );
});

// ==========================================
// 5. TRANG QUẢN TRỊ ĐƯỢC BẢO VỆ
// ==========================================
app.get('/admin/dashboard', checkAdmin, (req, res) => {
  res.status(200).send(
    renderPage(
      'Trang quản trị',
      `
        <section class="card">
          <h2>Trang quản trị hệ thống</h2>

          <p>
            Chúc mừng! Bạn đã đăng nhập quản trị thành công.
          </p>

          <div class="stat-box">
            <h3>${totalRequests}</h3>
            <p>Tổng số lượt truy cập hiện tại</p>
          </div>

          <a class="button" href="/stats">
            Xem thống kê
          </a>

          <a class="button logout" href="/admin/logout">
            Đăng xuất
          </a>
        </section>
      `
    )
  );
});

// ==========================================
// 6. ĐĂNG XUẤT QUẢN TRỊ
// ==========================================
app.get('/admin/logout', (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).send('Không thể đăng xuất. Vui lòng thử lại.');
    }

    res.redirect('/admin');
  });
});

// ==========================================
// 7. TRANG THỐNG KÊ TRUY CẬP
// ==========================================
app.get('/stats', (req, res) => {
  res.status(200).send(
    renderPage(
      'Thống kê truy cập',
      `
        <section class="card">
          <h2>Thống kê hoạt động truy cập</h2>

          <div class="stat-box">
            <h3>${totalRequests}</h3>
            <p>Tổng số lượt truy cập website</p>
          </div>

          <h3>Thống kê theo phương thức HTTP</h3>

          <table>
            <thead>
              <tr>
                <th>Phương thức</th>
                <th>Số lượt truy cập</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>GET</td>
                <td>${methodStats.GET}</td>
              </tr>

              <tr>
                <td>POST</td>
                <td>${methodStats.POST}</td>
              </tr>

              <tr>
                <td>PUT</td>
                <td>${methodStats.PUT}</td>
              </tr>

              <tr>
                <td>DELETE</td>
                <td>${methodStats.DELETE}</td>
              </tr>

              <tr>
                <td>Khác</td>
                <td>${methodStats.OTHER}</td>
              </tr>
            </tbody>
          </table>
        </section>
      `
    )
  );
});

// ==========================================
// 8. XỬ LÝ LỖI KHÔNG TÌM THẤY TRANG
// ==========================================
app.use((req, res) => {
  res.status(404).send(
    renderPage(
      '404 - Không tìm thấy trang',
      `
        <section class="card">
          <h2>404 - Không tìm thấy trang</h2>

          <p>
            Đường dẫn bạn vừa truy cập không tồn tại
            trên hệ thống.
          </p>

          <a class="button" href="/">
            Quay về trang chủ
          </a>
        </section>
      `
    )
  );
});

// ==========================================
// 9. KHỞI ĐỘNG MÁY CHỦ
// ==========================================
app.listen(PORT, () => {
  console.log('====================================');
  console.log('HỆ THỐNG GIÁM SÁT TRUY CẬP');
  console.log('Máy chủ đang chạy tại: http://localhost:' + PORT);
  console.log('Mã quản trị: 123456');
  console.log('Hệ thống đã sẵn sàng hoạt động!');
  console.log('====================================');
});
