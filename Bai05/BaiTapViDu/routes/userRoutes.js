const express = require('express');
const router = express.Router();

const userController = require('../controllers/userController');

// Hiển thị danh sách
router.get('/', userController.getUsers);

// Thêm người dùng
router.post('/add', userController.postAddUser);

// Xóa người dùng
router.post('/delete/:id', userController.postDeleteUser);

module.exports = router;