let books = [
  {
    code: 'S001',
    name: 'Dế Mèn Phiêu Lưu Ký',
    author: 'Tô Hoài',
    category: 'Văn học',
    year: 1941,
    quantity: 12
  },
  {
    code: 'S002',
    name: 'Tuổi Thơ Dữ Dội',
    author: 'Phùng Quán',
    category: 'Văn học',
    year: 1988,
    quantity: 8
  },
  {
    code: 'S003',
    name: 'Lập Trình JavaScript Cơ Bản',
    author: 'Nguyễn Văn Ba',
    category: 'Công nghệ',
    year: 2022,
    quantity: 15
  },
  {
    code: 'S004',
    name: 'Nhà Giả Kim',
    author: 'Paulo Coelho',
    category: 'Tiểu thuyết',
    year: 1988,
    quantity: 10
  },
  {
    code: 'S005',
    name: 'Đắc Nhân Tâm',
    author: 'Dale Carnegie',
    category: 'Kỹ năng sống',
    year: 1936,
    quantity: 20
  },
  {
    code: 'S006',
    name: 'Clean Code',
    author: 'Robert C. Martin',
    category: 'Công nghệ',
    year: 2008,
    quantity: 7
  },
  {
    code: 'S007',
    name: 'Harry Potter và Hòn Đá Phù Thủy',
    author: 'J. K. Rowling',
    category: 'Fantasy',
    year: 1997,
    quantity: 9
  },
  {
    code: 'S008',
    name: 'Tôi Thấy Hoa Vàng Trên Cỏ Xanh',
    author: 'Nguyễn Nhật Ánh',
    category: 'Văn học',
    year: 2010,
    quantity: 11
  },
  {
    code: 'S009',
    name: 'Đời Thay Đổi Khi Chúng Ta Thay Đổi',
    author: 'Andrew Matthews',
    category: 'Kỹ năng sống',
    year: 1988,
    quantity: 6
  },
  {
    code: 'S010',
    name: 'The Pragmatic Programmer',
    author: 'Andrew Hunt và David Thomas',
    category: 'Công nghệ',
    year: 1999,
    quantity: 5
  }
];

function getAllBooks() {
  return books;
}

function getBookByCode(code) {
  return books.find(book => book.code === code);
}

function addBook(book) {
  books.push(book);
}

function updateBook(code, updatedBook) {
  const index = books.findIndex(book => book.code === code);

  if (index === -1) return false;

  books[index] = updatedBook;
  return true;
}

function deleteBook(code) {
  const index = books.findIndex(book => book.code === code);

  if (index === -1) return false;

  books.splice(index, 1);
  return true;
}

function searchBooks(keyword) {
  const key = keyword.toLowerCase();

  return books.filter(book =>
    book.code.toLowerCase().includes(key) ||
    book.name.toLowerCase().includes(key) ||
    book.author.toLowerCase().includes(key) ||
    book.category.toLowerCase().includes(key)
  );
}

module.exports = {
  getAllBooks,
  getBookByCode,
  addBook,
  updateBook,
  deleteBook,
  searchBooks
};