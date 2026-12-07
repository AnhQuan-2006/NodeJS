# BÀI 05: XÂY DỰNG WEBSITE QUẢN LÝ THƯ VIỆN

**Sinh viên:** Nguyễn Anh Quân  
**Lớp:** CĐ-CNTT18A  
**Môn học:** Bài 4 – Xây dựng web với nền tảng Express (Express Framework)

---

## 1. Giới thiệu đề tài

Xây dựng website quản lý thư viện sử dụng Node.js và Express Framework theo mô hình MVC (Models – Views – Controllers).

Website hỗ trợ quản lý thông tin sách trong thư viện, giúp người dùng dễ dàng theo dõi, tìm kiếm và thực hiện các thao tác thêm, sửa, xóa thông tin sách.

## 2. Công nghệ sử dụng

- **Node.js:** Môi trường chạy JavaScript.
- **Express.js:** Framework xây dựng ứng dụng web.
- **Pug:** Template Engine xây dựng giao diện.
- **HTML/CSS:** Thiết kế và trình bày giao diện.
- **JavaScript:** Xử lý dữ liệu và chức năng.
- **GitHub:** Quản lý và lưu trữ mã nguồn.
- **Render:** Triển khai website trực tuyến.

## 3. Cấu trúc thư mục

```text
Bt05/
├── app.js
├── package.json
├── package-lock.json
├── .gitignore
│
├── models/
│   └── bookModel.js
│
├── controllers/
│   └── bookController.js
│
├── routes/
│   └── bookRoutes.js
│
├── views/
│   ├── layout.pug
│   ├── index.pug
│   ├── detail.pug
│   ├── form.pug
│   └── error.pug
│
├── public/
│   └── style.css
│
├── images/
│   ├── danh-sach-sach.png
│   ├── chi-tiet-sach.png
│   ├── them-sach.png
│   ├── sua-sach.png
│   ├── xoa-sach.png
│   ├── tim-kiem-sach.png
│   ├── kiem-tra-du-lieu.png
│   ├── xu-ly-loi-404.png
│   ├── terminal-server.png
│   └── kiem-thu-3-ban.png
│
└── README.md
```

## 4. Các chức năng chính

Website được xây dựng với các chức năng:

| STT | Chức năng | Mô tả |
|---|---|---|
| 1 | Xem danh sách sách | Hiển thị danh sách sách trong thư viện |
| 2 | Xem chi tiết sách | Hiển thị đầy đủ thông tin của từng quyển sách |
| 3 | Thêm sách | Nhập và thêm sách mới |
| 4 | Sửa sách | Cập nhật thông tin sách |
| 5 | Xóa sách | Xóa sách khỏi danh sách |
| 6 | Tìm kiếm sách | Tìm theo mã sách, tên sách, tác giả hoặc thể loại |
| 7 | Kiểm tra dữ liệu | Kiểm tra thông tin nhập vào trước khi lưu |
| 8 | Middleware ghi nhật ký | Ghi nhận thời gian, phương thức và đường dẫn truy cập |
| 9 | Middleware xử lý lỗi | Xử lý đường dẫn không tồn tại và lỗi máy chủ |

## 5. Dữ liệu sách

Khởi tạo sẵn 10 quyển sách với các thông tin:

- Mã sách.
- Tên sách.
- Tác giả.
- Thể loại.
- Năm xuất bản.
- Số lượng.

Dữ liệu được quản lý trong file `models/bookModel.js`.

## 6. Mô hình MVC

- **Models:** Quản lý dữ liệu sách, tìm kiếm, thêm, sửa và xóa.
- **Views:** Hiển thị giao diện bằng Pug kết hợp HTML/CSS.
- **Controllers:** Tiếp nhận yêu cầu và xử lý các chức năng quản lý sách.
- **Routes:** Định nghĩa các đường dẫn và kết nối với Controller.

## 7. Hướng dẫn chạy chương trình trên máy cá nhân (localhost)

### Bước 1: Mở thư mục dự án

Mở Terminal trong VS Code tại thư mục `Bt05`.

### Bước 2: Cài đặt các thư viện

```bash
npm install
```

### Bước 3: Khởi chạy ứng dụng

```bash
npm start
```

### Bước 4: Truy cập website

Mở trình duyệt và truy cập:

```text
http://localhost:3000
```

### Bước 5: Kiểm tra kết quả

Thực hiện kiểm tra các chức năng xem danh sách, xem chi tiết, thêm, sửa, xóa và tìm kiếm sách.

## 8. Hình ảnh kết quả chạy chương trình

### 8.1. Giao diện danh sách sách

![Danh sách sách](./images/danh-sach-sach.png)

### 8.2. Giao diện chi tiết sách

![Chi tiết sách](./images/chi-tiet-sach.png)

### 8.3. Giao diện thêm sách

![Thêm sách](./images/them-sach.png)

### 8.4. Giao diện cập nhật sách

![Sửa sách](./images/sua-sach.png)

### 8.5. Kết quả xóa sách

![Xóa sách](./images/xoa-sach.png)

### 8.6. Chức năng tìm kiếm sách

![Tìm kiếm sách](./images/tim-kiem-sach.png)

### 8.7. Kiểm tra dữ liệu đầu vào

![Kiểm tra dữ liệu](./images/kiem-tra-du-lieu.png)

### 8.8. Middleware xử lý lỗi

![Xử lý lỗi 404](./images/xu-ly-loi-404.png)

### 8.9. Kết quả chạy Server trên Terminal

![Terminal Server](./images/terminal-server.png)

## 9. Kiểm thử ứng dụng với 3 bạn học

Chia sẻ ứng dụng cho ít nhất 3 bạn học để kiểm tra các chức năng và ghi nhận phản hồi.

| Người kiểm thử | Nội dung kiểm thử | Kết quả |
|---|---|---|
| Bạn học 1 | Kiểm tra chức năng thêm sách và xem chi tiết | Điền kết quả thực tế |
| Bạn học 2 | Kiểm tra chức năng sửa và xóa sách | Điền kết quả thực tế |
| Bạn học 3 | Kiểm tra tìm kiếm và dữ liệu không hợp lệ | Điền kết quả thực tế |

### Phản hồi và cải tiến

Ghi nhận các góp ý của người kiểm thử, sửa lỗi và cải tiến giao diện, chức năng để ứng dụng hoạt động tốt hơn.

**Lưu ý:** Cập nhật nội dung bảng theo kết quả kiểm thử thực tế và bổ sung ảnh minh chứng nếu có.

## 10. Hướng dẫn triển khai website lên Render

### Bước 1: Đưa mã nguồn lên GitHub

Đưa toàn bộ mã nguồn thư mục `Bt05` lên repository GitHub `NodeJS`, bên trong thư mục `Bai04/Bt05`.

### Bước 2: Tạo Web Service trên Render

- Truy cập: https://render.com/
- Đăng nhập tài khoản.
- Chọn **New → Web Service**.
- Kết nối với repository GitHub chứa mã nguồn.

### Bước 3: Cấu hình triển khai

Nếu repository gốc là `NodeJS`, cấu hình như sau:

| Nội dung | Giá trị |
|---|---|
| Root Directory | `Bai04/Bt05` |
| Build Command | `npm install` |
| Start Command | `npm start` |

### Bước 4: Triển khai ứng dụng

Chọn **Deploy Web Service** và chờ Render cài đặt thư viện, khởi chạy ứng dụng.

### Bước 5: Truy cập website

Sau khi triển khai thành công, Render sẽ cung cấp đường dẫn website.

**Link ứng dụng đã triển khai:**

```text
Dán đường link Render của bạn tại đây
```

### Bước 6: Cập nhật ứng dụng

Khi chỉnh sửa mã nguồn, sử dụng các lệnh:

```bash
git add .
git commit -m "Cap nhat website quan ly thu vien"
git push
```

Render sẽ nhận thay đổi từ GitHub và triển khai phiên bản mới.

## 11. Kết luận

Qua bài thực hành, em đã xây dựng được website quản lý thư viện sử dụng Express Framework theo mô hình MVC.

Ứng dụng đáp ứng các chức năng quản lý sách cơ bản gồm xem danh sách, xem chi tiết, thêm, sửa, xóa và tìm kiếm. Đồng thời, ứng dụng có kiểm tra dữ liệu đầu vào, Middleware ghi nhật ký truy cập và Middleware xử lý lỗi.

Bài thực hành giúp em hiểu rõ hơn cách tổ chức mã nguồn theo mô hình MVC, xây dựng website bằng Express và triển khai ứng dụng lên hosting.