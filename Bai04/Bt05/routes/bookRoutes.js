const express = require('express');
const router = express.Router();
const bookController = require('../controllers/bookController');

// Danh sách và tìm kiếm
router.get('/', bookController.getBooks);

// Form thêm sách
router.get('/new', bookController.showAddForm);

// Xử lý thêm sách
router.post('/', bookController.addBook);

// Xem chi tiết
router.get('/:code', bookController.getBookDetail);

// Form sửa sách
router.get('/:code/edit', bookController.showEditForm);

// Xử lý sửa sách
router.post('/:code/edit', bookController.updateBook);

// Xử lý xóa sách
router.post('/:code/delete', bookController.deleteBook);

module.exports = router;