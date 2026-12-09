
const express = require('express');
const { connectDB } = require('./models/dbConnection');
const taskRoutes = require('./routes/taskRoutes');

const app = express();
const PORT = 3000;

app.use(express.json());

// Trang kiểm tra server
app.get('/', (req, res) => {
    res.send('RESTful API Quan Ly Cong Viec dang hoat dong!');
});

// API quản lý công việc
app.use('/api/tasks', taskRoutes);

// Xử lý lỗi 404
app.use((req, res) => {
    res.status(404).json({
        message: 'Khong tim thay duong dan API'
    });
});

// Khởi động server
async function startServer() {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log('MongoDB connected!');
            console.log(`Server running: http://localhost:${PORT}`);
            console.log(`API: http://localhost:${PORT}/api/tasks`);
        });
    } catch (error) {
        console.error('Loi khoi dong server:', error);
    }
}

startServer();
