
let books = [
  {
    code: 'S011',
    name: 'Cho Tôi Xin Một Vé Đi Tuổi Thơ',
    author: 'Nguyễn Nhật Ánh',
    category: 'Văn học',
    year: 2008,
    quantity: 14
  },
  {
    code: 'S012',
    name: 'Mắt Biếc',
    author: 'Nguyễn Nhật Ánh',
    category: 'Tiểu thuyết',
    year: 1990,
    quantity: 9
  },
  {
    code: 'S013',
    name: 'Số Đỏ',
    author: 'Vũ Trọng Phụng',
    category: 'Văn học',
    year: 1936,
    quantity: 7
  },
  {
    code: 'S014',
    name: 'Lão Hạc',
    author: 'Nam Cao',
    category: 'Truyện ngắn',
    year: 1943,
    quantity: 12
  },
  {
    code: 'S015',
    name: 'Bố Già',
    author: 'Mario Puzo',
    category: 'Tiểu thuyết',
    year: 1969,
    quantity: 6
  },
  {
    code: 'S016',
    name: 'Không Gia Đình',
    author: 'Hector Malot',
    category: 'Văn học thiếu nhi',
    year: 1878,
    quantity: 10
  },
  {
    code: 'S017',
    name: 'Đi Tìm Lẽ Sống',
    author: 'Viktor E. Frankl',
    category: 'Tâm lý học',
    year: 1946,
    quantity: 8
  },
  {
    code: 'S018',
    name: 'Những Người Khốn Khổ',
    author: 'Victor Hugo',
    category: 'Tiểu thuyết',
    year: 1862,
    quantity: 5
  },
  {
    code: 'S019',
    name: 'Tư Duy Nhanh Và Chậm',
    author: 'Daniel Kahneman',
    category: 'Tâm lý học',
    year: 2011,
    quantity: 11
  },
  {
    code: 'S020',
    name: 'Tuần Làm Việc 4 Giờ',
    author: 'Timothy Ferriss',
    category: 'Kỹ năng sống',
    year: 2007,
    quantity: 13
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
