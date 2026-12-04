const express = require('express');
const path = require('path');
const products = require('./data/products');

const app = express();
const PORT = process.env.PORT || 3000;

// Cấu hình EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Sử dụng thư mục public
app.use(express.static(path.join(__dirname, 'public')));

// Trang chủ
app.get('/', (req, res) => {
  res.redirect('/products');
});

// Hiển thị danh sách sản phẩm
app.get('/products', (req, res) => {
  res.render('products', {
    products: products,
    title: 'Danh sách sản phẩm'
  });
});

// Xem chi tiết sản phẩm
app.get('/products/:id', (req, res) => {
  const id = Number(req.params.id);

  const product = products.find(item => item.id === id);

  if (!product) {
    return res.status(404).render('error', {
      message: 'Không tìm thấy sản phẩm!'
    });
  }

  res.render('detail', {
    product: product
  });
});

// Tìm kiếm sản phẩm theo tên
app.get('/search', (req, res) => {
  const name = (req.query.name || '').trim();

  if (!name) {
    return res.redirect('/products');
  }

  const result = products.filter(product =>
    product.name.toLowerCase().includes(name.toLowerCase())
  );

  res.render('products', {
    products: result,
    title: 'Kết quả tìm kiếm',
    keyword: name
  });
});

// Lọc sản phẩm theo giá
app.get('/filter', (req, res) => {
  const maxPrice = Number(req.query.maxPrice);

  if (
    req.query.maxPrice === undefined ||
    req.query.maxPrice.trim() === '' ||
    !Number.isFinite(maxPrice) ||
    maxPrice < 0
  ) {
    return res.status(400).render('error', {
      message: 'Vui lòng nhập mức giá hợp lệ!'
    });
  }

  const result = products.filter(product =>
    product.price <= maxPrice
  );

  res.render('products', {
    products: result,
    title: 'Sản phẩm theo mức giá',
    maxPrice: maxPrice
  });
});

// Xử lý trang không tồn tại
app.use((req, res) => {
  res.status(404).render('error', {
    message: 'Đường dẫn bạn truy cập không tồn tại!'
  });
});

// Khởi động server
app.listen(PORT, () => {
  console.log(`Server đang chạy tại http://localhost:${PORT}`);
});