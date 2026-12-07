# BÀI 04. XÂY DỰNG ỨNG DỤNG TÍNH ĐIỂM HỌC TẬP

**Sinh viên:** Nguyễn Anh Quân  
**Lớp:** CĐ-CNTT18A  
**Môn học:** Node.js  
**Bài học:** Bài 4 – Xây dựng web với nền tảng Express (Express Framework)

---

## 1. Giới thiệu đề tài

Xây dựng ứng dụng tính điểm học tập sử dụng Node.js và Express.js, kết hợp với Pug hoặc Handlebars để xây dựng giao diện.

Ứng dụng cho phép người dùng nhập họ tên sinh viên, điểm thường xuyên, điểm giữa kỳ và điểm cuối kỳ. Sau khi gửi biểu mẫu, hệ thống tiếp nhận dữ liệu bằng phương thức POST, tính điểm trung bình theo trọng số và hiển thị kết quả xếp loại học tập.

## 2. Mục tiêu thực hiện

- Sử dụng Express.js để xây dựng ứng dụng web.
- Sử dụng Pug hoặc Handlebars để thiết kế giao diện.
- Tạo biểu mẫu nhập thông tin và điểm số sinh viên.
- Sử dụng phương thức POST để tiếp nhận dữ liệu.
- Tính điểm trung bình theo trọng số 20%, 30% và 50%.
- Hiển thị điểm trung bình và xếp loại học tập.
- Kiểm tra dữ liệu đầu vào, đảm bảo điểm nằm trong khoảng từ 0 đến 10.
- Xây dựng Middleware để xử lý lỗi trong ứng dụng.
- Triển khai ứng dụng lên hosting miễn phí.
- Cập nhật mã nguồn GitHub và kiểm tra ứng dụng sau khi triển khai.

## 3. Công nghệ sử dụng

- **Node.js:** Môi trường chạy JavaScript phía máy chủ.
- **Express.js:** Framework xây dựng ứng dụng web.
- **Pug hoặc Handlebars:** Công cụ tạo giao diện động.
- **HTML5:** Xây dựng cấu trúc biểu mẫu.
- **CSS3:** Thiết kế giao diện ứng dụng.
- **Visual Studio Code:** Môi trường lập trình.
- **Render:** Nền tảng triển khai ứng dụng trực tuyến.

## 4. Cấu trúc thư mục

```text
Bt04/
│
├── app.js
├── package.json
├── package-lock.json
├── .gitignore
│
├── views/
│   ├── index.pug
│   └── result.pug
│
└── public/
    └── style.css
```

*Lưu ý: Cấu trúc trên là ví dụ nếu sử dụng Pug. Tên và số lượng file cần khớp với mã nguồn thực tế của dự án.*

## 5. Hướng dẫn cài đặt và chạy chương trình trên localhost

**Bước 1: Mở thư mục Bt04 bằng Visual Studio Code.**

**Bước 2: Cài đặt các thư viện cần thiết.**

```bash
npm install
```

Nếu chưa cài các thư viện, có thể sử dụng:

```bash
npm install express pug
```

**Bước 3: Khởi chạy ứng dụng.**

```bash
npm start
```

**Bước 4: Mở trình duyệt và truy cập địa chỉ:**

```text
http://localhost:3000
```

## 6. Công thức tính điểm trung bình

Ứng dụng sử dụng công thức tính điểm trung bình theo trọng số:

**Điểm trung bình = Điểm thường xuyên × 20% + Điểm giữa kỳ × 30% + Điểm cuối kỳ × 50%**

Công thức:

```text
ĐTB = (Điểm thường xuyên × 0.2)
    + (Điểm giữa kỳ × 0.3)
    + (Điểm cuối kỳ × 0.5)
```

Kết quả được sử dụng để đánh giá và xếp loại học tập theo các mức điểm được quy định trong chương trình.

## 7. Các chức năng đã thực hiện

| Chức năng | Mô tả |
|---|---|
| Nhập họ tên | Tiếp nhận họ tên sinh viên |
| Nhập điểm thường xuyên | Tiếp nhận điểm hệ số 20% |
| Nhập điểm giữa kỳ | Tiếp nhận điểm hệ số 30% |
| Nhập điểm cuối kỳ | Tiếp nhận điểm hệ số 50% |
| Xử lý POST | Tiếp nhận dữ liệu từ biểu mẫu |
| Tính điểm trung bình | Tính điểm theo trọng số |
| Xếp loại học tập | Hiển thị kết quả học tập |
| Kiểm tra dữ liệu | Kiểm tra thông tin và giới hạn điểm từ 0 đến 10 |
| Middleware xử lý lỗi | Tiếp nhận và xử lý lỗi trong ứng dụng |

## 8. Hình ảnh kết quả thực hiện trên localhost

Sau khi chạy ứng dụng, chụp ảnh màn hình thực tế và lưu vào thư mục `images`.

```text
images/
├── giao-dien-nhap-diem.png
├── nhap-thong-tin-sinh-vien.png
├── ket-qua-tinh-diem.png
├── kiem-tra-du-lieu.png
└── xu-ly-loi.png
```

### 8.1. Giao diện nhập điểm

![Giao diện nhập điểm](./images/giao-dien-nhap-diem.png)

### 8.2. Nhập thông tin sinh viên

![Nhập thông tin sinh viên](./images/nhap-thong-tin-sinh-vien.png)

### 8.3. Kết quả tính điểm và xếp loại

![Kết quả tính điểm](./images/ket-qua-tinh-diem.png)

### 8.4. Kiểm tra dữ liệu đầu vào

![Kiểm tra dữ liệu](./images/kiem-tra-du-lieu.png)

### 8.5. Middleware xử lý lỗi

![Xử lý lỗi](./images/xu-ly-loi.png)

## 9. Triển khai ứng dụng lên hosting miễn phí

Sử dụng nền tảng Render để triển khai ứng dụng Express.js.

Các bước thực hiện:

**Bước 1:** Đưa mã nguồn dự án lên GitHub.

**Bước 2:** Truy cập trang https://render.com và đăng nhập tài khoản.

**Bước 3:** Chọn tạo Web Service mới và kết nối với repository GitHub chứa dự án.

**Bước 4:** Cấu hình thông tin triển khai:

- **Root Directory:** `Bai04/Bt04` nếu repository NodeJS chứa các thư mục lồng nhau.
- **Build Command:**

```bash
npm install
```

- **Start Command:**

```bash
npm start
```

**Bước 5:** Nhấn Deploy để bắt đầu triển khai ứng dụng.

**Bước 6:** Sau khi triển khai thành công, mở đường dẫn Render cung cấp để kiểm tra ứng dụng.

**Bước 7:** Cập nhật mã nguồn trên GitHub, thực hiện một thay đổi nhỏ trong giao diện hoặc nội dung ứng dụng, sau đó commit và push lên GitHub.

Render sẽ nhận diện thay đổi từ GitHub và triển khai lại ứng dụng.

**Bước 8:** Truy cập lại website để kiểm tra phiên bản đã được cập nhật.

### Đường dẫn ứng dụng đã triển khai

```text
[Dán đường dẫn Render thực tế của bạn vào đây]
```

