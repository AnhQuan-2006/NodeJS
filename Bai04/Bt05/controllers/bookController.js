
const Book = require('../models/bookModel');

// Kiểm tra tính hợp lệ của dữ liệu
function validateBook(data) {
  const code = String(data.code || '').trim();
  const name = String(data.name || '').trim();
  const author = String(data.author || '').trim();
  const category = String(data.category || '').trim();

  const year = Number(data.year);
  const quantity = Number(data.quantity);
  const currentYear = new Date().getFullYear();

  if (!code || !name || !author || !category ||
      data.year === '' || data.quantity === '' ||
      data.year === undefined || data.quantity === undefined) {
    return 'Vui lòng nhập đầy đủ thông tin sách.';
  }

  if (!Number.isInteger(year) || year < 1 || year > currentYear) {
    return `Năm xuất bản phải là số nguyên từ 1 đến ${currentYear}.`;
  }

  if (!Number.isInteger(quantity) || quantity < 0) {
    return 'Số lượng phải là số nguyên không âm.';
  }

  return null;
}

// Xem danh sách và tìm kiếm sách
exports.getBooks = (req, res) => {
  const keyword = String(req.query.q || '').trim();

  const books = keyword
    ? Book.searchBooks(keyword)
    : Book.getAllBooks();

  res.render('index', {
    title: 'Quản lý thư viện',
    books,
    keyword
  });
};

// Xem chi tiết sách
exports.getBookDetail = (req, res, next) => {
  const book = Book.getBookByCode(req.params.code);

  if (!book) {
    const error = new Error('Không tìm thấy sách cần xem.');
    error.status = 404;
    return next(error);
  }

  res.render('detail', {
    title: 'Chi tiết sách',
    book
  });
};

// Hiển thị form thêm sách
exports.showAddForm = (req, res) => {
  res.render('form', {
    title: 'Thêm sách mới',
    heading: 'Thêm sách mới',
    action: '/books',
    book: null,
    error: null
  });
};

// Xử lý thêm sách
exports.addBook = (req, res) => {
  const data = {
    code: String(req.body.code || '').trim(),
    name: String(req.body.name || '').trim(),
    author: String(req.body.author || '').trim(),
    category: String(req.body.category || '').trim(),
    year: Number(req.body.year),
    quantity: Number(req.body.quantity)
  };

  const error = validateBook(req.body);

  if (error) {
    return res.status(400).render('form', {
      title: 'Thêm sách mới',
      heading: 'Thêm sách mới',
      action: '/books',
      book: data,
      error
    });
  }

  if (Book.getBookByCode(data.code)) {
    return res.status(400).render('form', {
      title: 'Thêm sách mới',
      heading: 'Thêm sách mới',
      action: '/books',
      book: data,
      error: 'Mã sách đã tồn tại. Vui lòng nhập mã khác.'
    });
  }

  Book.addBook(data);
  res.redirect('/books');
};

// Hiển thị form sửa sách
exports.showEditForm = (req, res, next) => {
  const book = Book.getBookByCode(req.params.code);

  if (!book) {
    const error = new Error('Không tìm thấy sách cần sửa.');
    error.status = 404;
    return next(error);
  }

  res.render('form', {
    title: 'Cập nhật sách',
    heading: 'Cập nhật thông tin sách',
    action: `/books/${book.code}/edit`,
    book,
    error: null
  });
};

// Xử lý cập nhật sách
exports.updateBook = (req, res, next) => {
  const oldCode = req.params.code;
  const oldBook = Book.getBookByCode(oldCode);

  if (!oldBook) {
    const error = new Error('Không tìm thấy sách cần cập nhật.');
    error.status = 404;
    return next(error);
  }

  const data = {
    code: String(req.body.code || '').trim(),
    name: String(req.body.name || '').trim(),
    author: String(req.body.author || '').trim(),
    category: String(req.body.category || '').trim(),
    year: Number(req.body.year),
    quantity: Number(req.body.quantity)
  };

  const error = validateBook(req.body);

  if (error) {
    return res.status(400).render('form', {
      title: 'Cập nhật sách',
      heading: 'Cập nhật thông tin sách',
      action: `/books/${oldCode}/edit`,
      book: data,
      error
    });
  }

  const duplicate = Book.getBookByCode(data.code);

  if (duplicate && data.code !== oldCode) {
    return res.status(400).render('form', {
      title: 'Cập nhật sách',
      heading: 'Cập nhật thông tin sách',
      action: `/books/${oldCode}/edit`,
      book: data,
      error: 'Mã sách đã được sử dụng.'
    });
  }

  Book.updateBook(oldCode, data);
  res.redirect(`/books/${data.code}`);
};

// Xóa sách
exports.deleteBook = (req, res, next) => {
  const deleted = Book.deleteBook(req.params.code);

  if (!deleted) {
    const error = new Error('Không tìm thấy sách cần xóa.');
    error.status = 404;
    return next(error);
  }

  res.redirect('/books');
};
