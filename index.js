const express = require('express');
const app = express();

app.use(express.json());


// DATABASE SEMENTARA
let products = [
  {
    id: 1,
    name: "Indomie",
    price: 3500,
    stock: 100,
    category: "Makanan"
  },
  {
    id: 2,
    name: "Teh Botol",
    price: 5000,
    stock: 50,
    category: "Minuman"
  }
];


// HOME
app.get('/', (req, res) => {
  res.send('REST API Products Berhasil Berjalan');
});


// GET ALL PRODUCTS
app.get('/api/products', (req, res) => {
  res.status(200).json({
    message: "Berhasil mengambil data produk",
    data: products
  });
});


// POST PRODUCT
app.post('/api/products', (req, res) => {

  const { name, price, stock, category } = req.body;

  if (!name || !price || !stock || !category) {
    return res.status(400).json({
      message: "Semua field wajib diisi"
    });
  }

  const newProduct = {
    id: products.length > 0
      ? products[products.length - 1].id + 1
      : 1,
    name,
    price,
    stock,
    category
  };

  products.push(newProduct);

  res.status(201).json({
    message: "Produk berhasil ditambahkan",
    data: newProduct
  });

});


// PUT PRODUCT
app.put('/api/products/:id', (req, res) => {

  const id = parseInt(req.params.id);

  const product = products.find(p => p.id === id);

  if (!product) {
    return res.status(404).json({
      message: "Produk tidak ditemukan"
    });
  }

  const { price, stock } = req.body;

  if (price !== undefined) {
    product.price = price;
  }

  if (stock !== undefined) {
    product.stock = stock;
  }

  res.status(200).json({
    message: "Produk berhasil diupdate",
    data: product
  });

});


// DELETE PRODUCT
app.delete('/api/products/:id', (req, res) => {

  const id = parseInt(req.params.id);

  const product = products.find(p => p.id === id);

  if (!product) {
    return res.status(404).json({
      message: "Produk tidak ditemukan"
    });
  }

  products = products.filter(p => p.id !== id);

  res.status(200).json({
    message: "Produk berhasil dihapus"
  });

});


// SERVER
const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});