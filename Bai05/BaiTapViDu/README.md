# Bài 5. Xây dựng ứng dụng web hướng máy chủ

**Sinh viên:** Nguyễn Anh Quân  
**Lớp:** CĐ-CNTT18A

## 1. Giới thiệu

Xây dựng ứng dụng web hướng máy chủ sử dụng Node.js, Express.js, MongoDB và Pug theo mô hình MVC.

Ứng dụng cho phép quản lý danh sách người dùng, thực hiện các thao tác thêm, hiển thị và xóa người dùng thông qua giao diện web.

## 2. Công nghệ sử dụng

- Node.js
- Express.js
- MongoDB
- Pug
- Body-parser


## 4. Chức năng chính

- Hiển thị danh sách người dùng từ MongoDB.
- Thêm người dùng mới với họ tên và email.
- Xóa người dùng khỏi danh sách.
- Sử dụng mô hình MVC để tổ chức mã nguồn.
- Sử dụng Pug để xây dựng giao diện.

## 5. Hình ảnh kết quả

### 5.1. Giao diện danh sách người dùng

<img width="463" height="286" alt="image" src="https://github.com/user-attachments/assets/42c5594a-0c72-4501-b422-a1c80360c74c" />


### 5.2. Kết quả thêm người dùng

<img width="541" height="404" alt="image" src="https://github.com/user-attachments/assets/78a3b7a5-a959-496b-99e6-c6984c3c0fca" />


### 5.3. Kết quả sau xóa người dùng

<img width="487" height="287" alt="image" src="https://github.com/user-attachments/assets/3f7a06af-c9c3-4567-a4e4-57c5d34eeb3a" />


## 6. Cài đặt và chạy chương trình

**Bước 1:** Mở Terminal tại thư mục `UserApp`.

**Bước 2:** Cài đặt thư viện:

```bash
npm install
```

**Bước 3:** Khởi động MongoDB.

**Bước 4:** Chạy ứng dụng:

```bash
npm start
```

**Bước 5:** Truy cập địa chỉ:

```text
http://localhost:3000/users
```

## 7. Kết quả thực hiện

Ứng dụng hiển thị danh sách người dùng và biểu mẫu thêm người dùng mới. Người dùng có thể nhập họ tên, email để thêm dữ liệu hoặc nhấn Delete để xóa người dùng khỏi MongoDB.

## 8. Kết luận

Qua bài thực hành, em đã tìm hiểu cách xây dựng ứng dụng web bằng Express.js kết hợp MongoDB, tổ chức chương trình theo mô hình MVC và sử dụng Pug để tạo giao diện. Đồng thời, em đã thực hiện được các thao tác thêm, hiển thị và xóa dữ liệu người dùng.
