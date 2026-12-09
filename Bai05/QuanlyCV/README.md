# BÀI 5: XÂY DỰNG RESTful API QUẢN LÝ CÔNG VIỆC CÁ NHÂN

## 1. Thông tin sinh viên

- **Họ và tên:** Nguyễn Anh Quân
- **Lớp:** CĐ-CNTT18A
- **Tên bài tập:** Xây dựng RESTful API quản lý công việc cá nhân
- **Công nghệ sử dụng:** Node.js, Express.js, MongoDB, Postman


## 2. Công nghệ sử dụng

- Node.js
- Express.js
- MongoDB
- MongoDB Native Driver
- Postman
- Visual Studio Code


## 3. Cài đặt và chạy chương trình

### Bước 1: Cài đặt thư viện

Mở Terminal tại thư mục dự án và chạy:

```bash
npm install
```

Nếu chưa có các thư viện cần thiết, chạy:

```bash
npm install express mongodb
```

### Bước 2: Khởi động MongoDB

Đảm bảo MongoDB đang hoạt động trên máy tính.

Thông tin kết nối:

```text
mongodb://127.0.0.1:27017
```

Tên cơ sở dữ liệu:

```text
quanlycv
```

### Bước 3: Khởi động Server

```bash
node app.js
```

Khi chạy thành công, Terminal hiển thị thông báo Server đang hoạt động trên cổng 3000.

### Bước 4: Truy cập API

Địa chỉ API:

```text
http://localhost:3000/api/tasks
```


## 4. Kết quả kiểm thử API bằng Postman

### 4.1. Lấy danh sách công việc (GET)

**URL:**
```text
http://localhost:3000/api/tasks
```

**Hình ảnh minh chứng:**

<img width="1110" height="895" alt="image" src="https://github.com/user-attachments/assets/ef8c8a72-f0b8-4858-a2aa-3c74cdb15a38" />

### 4.2. Xem chi tiết công việc (GET)

**URL:**
```text
http://localhost:3000/api/tasks/ID_CONG_VIEC
```

**Hình ảnh minh chứng:**

<img width="1100" height="831" alt="image" src="https://github.com/user-attachments/assets/d7237fa6-0844-4d50-b16d-c1b464fd7f00" />


### 4.3. Thêm công việc mới (POST)

**URL:**
```text
http://localhost:3000/api/tasks
```

**Body JSON mẫu:**

```json
{
    "title": "Hoan thanh bai tap NodeJS",
    "description": "Xay dung RESTful API quan ly cong viec ca nhan",
    "deadline": "2026-12-15T23:59:00.000Z",
    "priority": "high",
    "status": "pending"
}
```

**Hình ảnh minh chứng:**

<img width="1087" height="832" alt="image" src="https://github.com/user-attachments/assets/05350bae-5421-4585-a2e8-016c89f2de63" />


### 4.4. Cập nhật công việc (PUT)

**URL:**
```text
http://localhost:3000/api/tasks/ID_CONG_VIEC
```


**Hình ảnh minh chứng:**

<img width="1116" height="872" alt="image" src="https://github.com/user-attachments/assets/78b5080c-e31f-4b7c-811e-ad89bcbbea9e" />


### 4.5. Xóa công việc (DELETE)

**URL:**
```text
http://localhost:3000/api/tasks/ID_CONG_VIEC
```

**Hình ảnh minh chứng:**

<img width="1091" height="815" alt="image" src="https://github.com/user-attachments/assets/d189df9d-a2f9-4f54-a0d1-2dbbd1ffa809" />


### 4.6. Lọc công việc theo trạng thái

**URL:**
```text
http://localhost:3000/api/tasks?status=completed
```

**Hình ảnh minh chứng:**

<img width="1102" height="738" alt="image" src="https://github.com/user-attachments/assets/02149da1-5e4d-446d-ac1a-666d1649a94e" />


### 4.7. Lọc công việc theo mức độ ưu tiên

**URL:**
```text
http://localhost:3000/api/tasks?priority=high
```

**Hình ảnh minh chứng:**

![Lọc công việc theo mức độ ưu tiên](./images/filter-priority.png)

### 4.8. Kiểm tra dữ liệu không hợp lệ

Thử gửi dữ liệu không hợp lệ để kiểm tra chức năng xác thực dữ liệu đầu vào.

**Hình ảnh minh chứng:**

<img width="1137" height="904" alt="image" src="https://github.com/user-attachments/assets/b784bef0-f9e2-41db-955b-7d0ae9a7c0a9" />


### 4.9. Kiểm tra ID không hợp lệ

**Hình ảnh minh chứng:**

<img width="1096" height="633" alt="image" src="https://github.com/user-attachments/assets/b194f129-db0e-4f23-9473-d9528f10b659" />


## 5. Kết quả chạy chương trình

Hình ảnh minh chứng Server khởi động thành công trong Terminal:

<img width="389" height="116" alt="image" src="https://github.com/user-attachments/assets/8ff5367c-670e-4e11-9a59-19b93e1a7eeb" />


Hình ảnh minh chứng dữ liệu được lưu trong MongoDB:

<img width="1762" height="862" alt="image" src="https://github.com/user-attachments/assets/dbe23e33-7ff1-4f46-857f-fc23d1a77d96" />


## 6. Kết luận

Sau khi hoàn thành bài tập, em đã xây dựng được RESTful API quản lý công việc cá nhân bằng Node.js, Express.js và MongoDB.

Các chức năng thêm, xem, cập nhật, xóa và lọc công việc đã được xây dựng. API được kiểm thử bằng Postman, hỗ trợ trả về dữ liệu JSON và các mã trạng thái HTTP phù hợp.
