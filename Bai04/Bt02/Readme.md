# BÀI THỰC HÀNH BT02: XÂY DỰNG WEBSITE TRA CỨU SẢN PHẨM

## 1. Thông tin sinh viên

- **Họ và tên:** Nguyễn Anh Quân
- **Lớp:** CĐ-CNTT18A
- **Tên bài thực hành:** Bt02 – Xây dựng website tra cứu sản phẩm
- **Công nghệ sử dụng:** Node.js, Express.js, EJS, HTML, CSS, JavaScript.

## 2. Giới thiệu

Xây dựng website tra cứu sản phẩm sử dụng Express.js và EJS. Website cho phép người dùng xem danh sách sản phẩm, tìm kiếm sản phẩm theo tên, lọc sản phẩm theo giá và xem thông tin chi tiết của từng sản phẩm.

Giao diện được thiết kế đơn giản, thân thiện, có hiển thị hình ảnh, tên, mã sản phẩm, danh mục và giá bán.

## 3. Các chức năng chính

- Hiển thị danh sách 10 sản phẩm.
- Hiển thị hình ảnh và thông tin sản phẩm.
- Tìm kiếm sản phẩm theo tên.
- Lọc sản phẩm theo mức giá tối đa.
- Xem thông tin chi tiết của từng sản phẩm.
- Kiểm tra và thông báo khi không tìm thấy sản phẩm.
- Xử lý đường dẫn không tồn tại bằng trang thông báo lỗi.
- Thiết kế giao diện tương thích với màn hình điện thoại và máy tính.

## 4. Công nghệ sử dụng

| Công nghệ | Vai trò |
|---|---|
| Node.js | Môi trường chạy JavaScript |
| Express.js | Xây dựng máy chủ và định tuyến |
| EJS | Hiển thị dữ liệu động |
| HTML | Xây dựng cấu trúc trang web |
| CSS | Thiết kế giao diện |
| JavaScript | Xử lý dữ liệu sản phẩm |

## 5. Cấu trúc thư mục

```text
Bt02/
│
├── data/
│   └── products.js
│
├── public/
│   └── style.css
│
├── views/
│   ├── products.ejs
│   ├── detail.ejs
│   └── error.ejs
│
├── app.js
├── package.json
├── package-lock.json
└── README.md
```

## 6. Hướng dẫn cài đặt và chạy chương trình

**Bước 1:** Mở thư mục Bt02 bằng Visual Studio Code.

**Bước 2:** Mở Terminal tại thư mục dự án.

**Bước 3:** Cài đặt các thư viện cần thiết:

```bash
npm install
```

**Bước 4:** Khởi động máy chủ:

```bash
npm start
```

**Bước 5:** Mở trình duyệt và truy cập:

```text
http://localhost:3000
```

Website sẽ chuyển đến trang danh sách sản phẩm.

## 7. Các đường dẫn chức năng

| Đường dẫn | Chức năng |
|---|---|
| `/` | Trang chủ |
| `/products` | Hiển thị danh sách sản phẩm |
| `/products/1` | Xem chi tiết sản phẩm có ID 1 |
| `/search?name=iPhone` | Tìm kiếm sản phẩm theo tên |
| `/filter?maxPrice=5000000` | Lọc sản phẩm theo giá tối đa |

## 8. Hình ảnh minh họa

### 8.1. Giao diện danh sách sản phẩm

<img width="1917" height="916" alt="image" src="https://github.com/user-attachments/assets/f79b641a-be30-4ff6-b550-37efd3921d84" />


### 8.2. Giao diện chi tiết sản phẩm

<img width="710" height="897" alt="image" src="https://github.com/user-attachments/assets/c31c934a-3af9-4151-9b01-8243cf90ef10" />

### 8.3. Chức năng tìm kiếm sản phẩm

<img width="1375" height="760" alt="image" src="https://github.com/user-attachments/assets/008a2f71-ea27-461e-9f3d-5500b2ddf0c7" />


### 8.4. Chức năng lọc sản phẩm theo giá, Sau khi lọc theo giá


<img width="1561" height="845" alt="image" src="https://github.com/user-attachments/assets/40de9b53-44b1-4c8e-b6d5-f7101ddb4c87" />


### 8.5. Giao diện thông báo lỗi

<img width="1552" height="610" alt="image" src="https://github.com/user-attachments/assets/840742c0-7479-4c33-8b42-96d59f6c7aa9" />


## 9. Kết quả đạt được

Sau khi hoàn thành bài thực hành, website có thể thực hiện các chức năng:

- Hiển thị danh sách 10 sản phẩm với đầy đủ thông tin.
- Tìm kiếm sản phẩm theo tên.
- Lọc sản phẩm theo giá tối đa.
- Xem trang chi tiết sản phẩm.
- Xử lý trường hợp không tìm thấy sản phẩm.
- Hiển thị giao diện rõ ràng, dễ sử dụng.


**Lớp: CĐ-CNTT18A**
