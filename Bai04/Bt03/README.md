# BÀI 03. XÂY DỰNG HỆ THỐNG GIÁM SÁT TRUY CẬP

**Sinh viên:** Nguyễn Anh Quân  
**Lớp:** CĐ-CNTT18A  
**Môn học:** Node.js  
**Bài học:** Bài 4 – Xây dựng web với nền tảng Express (Express Framework)

---

## 1. Giới thiệu đề tài

Xây dựng website giám sát truy cập sử dụng Node.js và Express.js. Hệ thống cho phép theo dõi hoạt động truy cập của người dùng, ghi nhật ký các yêu cầu HTTP, thống kê số lượt truy cập và kiểm soát quyền truy cập vào trang quản trị bằng mã xác thực giả lập.

## 2. Mục tiêu thực hiện

- Xây dựng các trang `/`, `/news`, `/admin`, `/stats`.
- Sử dụng Middleware để ghi nhật ký truy cập.
- Ghi nhận thời gian, phương thức HTTP và đường dẫn truy cập.
- Đếm tổng số lượt truy cập vào hệ thống.
- Thống kê lượt truy cập theo phương thức HTTP.
- Kiểm soát quyền truy cập trang quản trị bằng mã xác thực.
- Xử lý các mã trạng thái HTTP 200, 403 và 404.
- Theo dõi nhật ký hoạt động của máy chủ khi triển khai website.

## 3. Công nghệ sử dụng

- **Node.js:** Môi trường chạy JavaScript phía máy chủ.
- **Express.js:** Framework xây dựng ứng dụng web.
- **Express-session:** Quản lý phiên đăng nhập.
- **HTML5:** Xây dựng cấu trúc trang web.
- **CSS3:** Thiết kế giao diện website.
- **Visual Studio Code:** Môi trường viết và chỉnh sửa mã nguồn.

## 4. Cấu trúc thư mục

```text
Bt03/
│
├── app.js
├── package.json
├── package-lock.json
├── .gitignore
│
└── public/
    └── style.css
```

## 5. Hướng dẫn cài đặt và chạy chương trình

**Bước 1: Mở thư mục dự án bằng Visual Studio Code.**

**Bước 2: Mở Terminal và cài đặt các thư viện cần thiết.**

```bash
npm install express express-session
```

**Bước 3: Khởi chạy chương trình.**

```bash
npm start
```

**Bước 4: Mở trình duyệt và truy cập địa chỉ:**

```text
http://localhost:3000
```

## 6. Các chức năng đã thực hiện

| Chức năng | Mô tả |
|---|---|
| Trang chủ `/` | Hiển thị thông tin hệ thống |
| Trang tin tức `/news` | Hiển thị các nội dung tin tức |
| Trang quản trị `/admin` | Hiển thị biểu mẫu đăng nhập |
| Trang thống kê `/stats` | Hiển thị tổng lượt truy cập và thống kê HTTP |
| Middleware ghi nhật ký | Ghi thời gian, phương thức và đường dẫn |
| Middleware đếm truy cập | Tự động tăng tổng số lượt truy cập |
| Kiểm soát truy cập | Yêu cầu mã xác thực trước khi vào trang quản trị |
| Xử lý lỗi 403 | Từ chối truy cập khi không có quyền |
| Xử lý lỗi 404 | Thông báo khi đường dẫn không tồn tại |

## 7. Mã truy cập quản trị

Mã truy cập được sử dụng trong quá trình thực hành:

```text
123456
```

- Nhập đúng mã: Đăng nhập thành công và chuyển đến trang quản trị.
- Nhập sai mã: Hệ thống trả về trạng thái HTTP 403.
- Chưa đăng nhập mà truy cập trang quản trị: Hệ thống từ chối truy cập.

## 8. Kết quả thực hiện

Sau khi hoàn thành, website có thể thực hiện các chức năng:

- Hiển thị trang chủ và trang tin tức.
- Ghi nhật ký các yêu cầu truy cập trên Terminal.
- Thống kê tổng số lượt truy cập.
- Thống kê số lượng yêu cầu GET, POST, PUT và DELETE.
- Đăng nhập và đăng xuất trang quản trị.
- Kiểm soát quyền truy cập bằng Middleware.
- Hiển thị thông báo lỗi tương ứng với mã trạng thái HTTP.

## 9. Hình ảnh kết quả

Sau khi chạy chương trình, chụp ảnh màn hình thực tế và lưu vào thư mục `images`.

```text
images/
├── trang-chu.png
├── trang-tin-tuc.png
├── dang-nhap-quan-tri.png
├── trang-quan-tri.png
├── thong-ke.png
├── loi-403.png
├── loi-404.png
└── server-logs.png
```

Chèn hình ảnh vào README:

### 9.1. Trang chủ

<img width="1600" height="768" alt="image" src="https://github.com/user-attachments/assets/25c51ee4-43f6-4c0e-803f-65d3981901cf" />


### 9.2. Trang tin tức

<img width="1597" height="770" alt="image" src="https://github.com/user-attachments/assets/16a51818-90b3-488d-9aec-edc1fa9c59e9" />


### 9.3. Trang đăng nhập quản trị

<img width="1594" height="759" alt="image" src="https://github.com/user-attachments/assets/5d0bf004-0b4c-4005-84a9-727da46bf6a4" />


### 9.4. Trang quản trị

<img width="1600" height="765" alt="image" src="https://github.com/user-attachments/assets/e1d01501-9855-46d4-8ed2-8fadf31b25e3" />


### 9.5. Trang thống kê truy cập

<img width="1598" height="770" alt="image" src="https://github.com/user-attachments/assets/d72c3ee4-b784-43b7-bc96-def47481f1d6" />


### 9.6. Kiểm tra lỗi 403

<img width="1600" height="698" alt="image" src="https://github.com/user-attachments/assets/dda8bc16-55c8-4d4d-8c0e-ebda3423ad06" />



### 9.7. Nhật ký máy chủ

<img width="291" height="407" alt="image" src="https://github.com/user-attachments/assets/965cf0f4-56ca-4825-a121-31c9ec7a0500" />

## 10. Triển khai website lên hosting miễn phí

Sử dụng nền tảng Render để triển khai ứng dụng Express.js.

Các bước thực hiện:

1. Đưa mã nguồn dự án lên GitHub.
2. Truy cập https://render.com và đăng nhập.
3. Chọn tạo Web Service mới.
4. Kết nối với repository GitHub chứa dự án.
5. Chọn thư mục dự án `Bai04/Bt03` nếu repository có cấu trúc thư mục lồng nhau.
6. Thiết lập lệnh cài đặt:

```bash
npm install
```

7. Thiết lập lệnh khởi chạy:

```bash
npm start
```

8. Tiến hành triển khai và chờ Render hoàn tất.
9. Mở đường dẫn website được Render cung cấp để kiểm tra.
10. Truy cập mục Logs trên Render để theo dõi nhật ký truy cập khi người dùng sử dụng website.

**Đường dẫn website sau khi triển khai:**

```text
[Dán URL Render của bạn vào đây]
```

## 11. Kết luận

Qua bài thực hành, em đã tìm hiểu và vận dụng Express.js để xây dựng hệ thống giám sát truy cập website. Em đã thực hiện được việc sử dụng Middleware để ghi nhật ký, thống kê lượt truy cập, kiểm soát quyền quản trị và xử lý các mã trạng thái HTTP.

Bài thực hành giúp em hiểu rõ hơn về cách xây dựng ứng dụng web bằng Express.js và cách theo dõi hoạt động của máy chủ khi triển khai thực tế.

---

**Sinh viên thực hiện:** Nguyễn Anh Quân  
**Lớp:** CĐ-CNTT18A
