const express = require('express');
const { MongoClient } = require('mongodb');
const userRoutes = require('./routes/userRoutes');

const app = express();

const url = 'mongodb://127.0.0.1:27017';
const dbName = 'userdb';

// Cấu hình Pug
app.set('view engine', 'pug');
app.set('views', './views');

// Đọc dữ liệu POST
app.use(express.urlencoded({ extended: false }));

// Định tuyến người dùng
app.use('/users', userRoutes);

// Kết nối MongoDB
async function startServer() {
    try {
        const client = new MongoClient(url);

        await client.connect();

        console.log('Connected to MongoDB!');

        global.db = client.db(dbName);

        app.listen(3000, () => {
            console.log('Server is running on port 3000');
            console.log('Truy cập: http://localhost:3000/users');
        });

    } catch (error) {
        console.error('Lỗi kết nối MongoDB:', error);
    }
}

startServer();