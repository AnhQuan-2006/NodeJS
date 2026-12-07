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

<img width="1600" height="813" alt="image" src="https://github.com/user-attachments/assets/2c9806a5-a13c-4f83-ae46-f8319d7d08ed" />


### 8.2. Nhập thông tin sinh viên

<img width="621" height="295" alt="image" src="https://github.com/user-attachments/assets/3cd52382-edf6-43d2-8185-3c92f4184e2e" />


### 8.3. Kết quả tính điểm và xếp loại

<img width="620" height="291" alt="image" src="https://github.com/user-attachments/assets/98db5d92-f0cd-43e0-aac4-6c32b9aff362" />


### 8.4. Kiểm tra dữ liệu đầu vào

<img width="655" height="143" alt="image" src="https://github.com/user-attachments/assets/9b336959-5ca1-4016-90fb-e481c009d205" />


### 8.5. Middleware xử lý lỗi

<img width="1193" height="610" alt="image" src="https://github.com/user-attachments/assets/786ca5f5-828e-4824-9297-4ae807667ffa" />



