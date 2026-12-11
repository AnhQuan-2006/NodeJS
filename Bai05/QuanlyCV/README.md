# BÀI 5: XÂY DỰNG RESTful API QUẢN LÝ CÔNG VIỆC CÁ NHÂN

## 1. Thông tin sinh viên

- **Họ và tên:** Nguyễn Anh Quân
- **Lớp:** CĐ-CNTT18A
- **Tên bài tập:** Xây dựng RESTful API quản lý công việc cá nhân
- **Công nghệ sử dụng:** Node.js, Express.js, MongoDB, Postman

## 2. Giới thiệu bài tập

Xây dựng RESTful API quản lý công việc cá nhân bằng Node.js và Express.js, sử dụng MongoDB để lưu trữ dữ liệu.

API cho phép người dùng thực hiện các chức năng:
- Lấy danh sách công việc.
- Xem chi tiết công việc theo ID.
- Thêm công việc mới.
- Cập nhật thông tin công việc.
- Xóa công việc.
- Lọc công việc theo trạng thái.
- Lọc công việc theo mức độ ưu tiên.
- Kiểm tra dữ liệu đầu vào và xử lý lỗi.

## 3. Công nghệ sử dụng

- Node.js
- Express.js
- MongoDB
- MongoDB Native Driver
- Postman
- Visual Studio Code


## 5. Cài đặt và chạy chương trình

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

## 6. Các API đã xây dựng

| Phương thức | Đường dẫn | Chức năng |
|---|---|---|
| GET | `/api/tasks` | Lấy danh sách công việc |
| GET | `/api/tasks/:id` | Xem chi tiết công việc |
| POST | `/api/tasks` | Thêm công việc |
| PUT | `/api/tasks/:id` | Cập nhật công việc |
| DELETE | `/api/tasks/:id` | Xóa công việc |
| GET | `/api/tasks?status=completed` | Lọc theo trạng thái |
| GET | `/api/tasks?priority=high` | Lọc theo mức độ ưu tiên |

## 7. Các trường dữ liệu công việc

| Tên trường | Ý nghĩa |
|---|---|
| `title` | Tên công việc |
| `description` | Mô tả công việc |
| `deadline` | Thời hạn hoàn thành |
| `priority` | Mức độ ưu tiên: low, medium, high |
| `status` | Trạng thái: pending, in_progress, completed |

## 8. Kết quả kiểm thử API bằng Postman

### 8.1. Lấy danh sách công việc (GET)

**URL:**
```text
http://localhost:3000/api/tasks
```

**Hình ảnh minh chứng:**

![GET danh sách công việc](./images/get-tasks.png)

### 8.2. Xem chi tiết công việc (GET)

**URL:**
```text
http://localhost:3000/api/tasks/ID_CONG_VIEC
```

**Hình ảnh minh chứng:**

![GET chi tiết công việc](./images/get-task-detail.png)

### 8.3. Thêm công việc mới (POST)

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

![POST thêm công việc](./images/post-task.png)

### 8.4. Cập nhật công việc (PUT)

**URL:**
```text
http://localhost:3000/api/tasks/ID_CONG_VIEC
```

**Body JSON mẫu:**

```json
{
    "status": "completed"
}
```

**Hình ảnh minh chứng:**

![PUT cập nhật công việc](./images/put-task.png)

### 8.5. Xóa công việc (DELETE)

**URL:**
```text
http://localhost:3000/api/tasks/ID_CONG_VIEC
```

**Hình ảnh minh chứng:**

![DELETE xóa công việc](./images/delete-task.png)

### 8.6. Lọc công việc theo trạng thái

**URL:**
```text
http://localhost:3000/api/tasks?status=completed
```

**Hình ảnh minh chứng:**

![Lọc công việc theo trạng thái](./images/filter-status.png)

### 8.7. Lọc công việc theo mức độ ưu tiên

**URL:**
```text
http://localhost:3000/api/tasks?priority=high
```

**Hình ảnh minh chứng:**

![Lọc công việc theo mức độ ưu tiên](./images/filter-priority.png)

### 8.8. Kiểm tra dữ liệu không hợp lệ

Thử gửi dữ liệu không hợp lệ để kiểm tra chức năng xác thực dữ liệu đầu vào.

**Hình ảnh minh chứng:**

![Kiểm tra dữ liệu không hợp lệ](./images/invalid-data.png)

### 8.9. Kiểm tra ID không hợp lệ

**Hình ảnh minh chứng:**

![Kiểm tra ID không hợp lệ](./images/invalid-id.png)

## 9. Kết quả chạy chương trình

Hình ảnh minh chứng Server khởi động thành công trong Terminal:

![Server chạy thành công](./images/server-running.png)

Hình ảnh minh chứng dữ liệu được lưu trong MongoDB:

![Dữ liệu MongoDB](./images/mongodb-data.png)

## 10. Kết luận

Sau khi hoàn thành bài tập, em đã xây dựng được RESTful API quản lý công việc cá nhân bằng Node.js, Express.js và MongoDB.

Các chức năng thêm, xem, cập nhật, xóa và lọc công việc đã được xây dựng. API được kiểm thử bằng Postman, hỗ trợ trả về dữ liệu JSON và các mã trạng thái HTTP phù hợp.

Qua bài tập, em hiểu rõ hơn về cách xây dựng RESTful API theo mô hình MVC, kết nối cơ sở dữ liệu MongoDB và kiểm thử API bằng Postman.