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

<img width="1564" height="780" alt="image" src="https://github.com/user-attachments/assets/477902a7-51d8-4ec3-a214-1810afb3c679" />


### 8.2. Giao diện chi tiết sách

<img width="1462" height="787" alt="image" src="https://github.com/user-attachments/assets/fca71138-8d35-4329-b3f9-ca1628fcd5b6" />


### 8.3. Giao diện thêm sách

!<img width="1552" height="745" alt="image" src="https://github.com/user-attachments/assets/d1a38d50-292e-43dc-a83a-60a3c8a29f65" />


### 8.4. Kết quả xóa sách

<img width="1461" height="287" alt="image" src="https://github.com/user-attachments/assets/cc60d979-adf6-44f0-ad0a-adfb9d3bdf98" />


### 8.5. Chức năng tìm kiếm sách

<img width="1548" height="597" alt="image" src="https://github.com/user-attachments/assets/f769f42d-e6e0-4d0b-a55b-3faea66f8ba3" />


### 8.6. Kiểm tra dữ liệu đầu vào

<img width="1429" height="349" alt="image" src="https://github.com/user-attachments/assets/3e8d5327-7501-4f9a-a6a0-cf5023a9ffcc" />


### 8.7. Middleware xử lý lỗi

<img width="1512" height="536" alt="image" src="https://github.com/user-attachments/assets/cb7f93be-78ff-494f-b853-3be7cf7ed729" />


### 8.8. Kết quả chạy Server trên Terminal

<img width="516" height="239" alt="image" src="https://github.com/user-attachments/assets/e110239c-79d7-46ea-90de-1b316f66779a" />



## 11. Kết luận

Qua bài thực hành, em đã xây dựng được website quản lý thư viện sử dụng Express Framework theo mô hình MVC.

Ứng dụng đáp ứng các chức năng quản lý sách cơ bản gồm xem danh sách, xem chi tiết, thêm, sửa, xóa và tìm kiếm. Đồng thời, ứng dụng có kiểm tra dữ liệu đầu vào, Middleware ghi nhật ký truy cập và Middleware xử lý lỗi.

Bài thực hành giúp em hiểu rõ hơn cách tổ chức mã nguồn theo mô hình MVC, xây dựng website bằng Express và triển khai ứng dụng lên hosting.
