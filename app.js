const express = require('express');
const app = express();
const port = 3000;

// Middleware to parse JSON
app.use(express.json());

// Middleware to log requests
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// In-memory product data
let products = [
  { id: 1, name: 'Laptop', price: 1000 },
  { id: 2, name: 'Phone', price: 500 }
];

// Root route
app.get('/', (req, res) => {
  res.send('Hello, Express!');
});

// GET all products and POST new product
app.route('/products')
  .get((req, res) => {
    res.json(products);
  })
  .post((req, res) => {
    const newProduct = {
      id: products.length + 1,
      ...req.body
    };
    products.push(newProduct);
    res.status(201).json(newProduct);
  });

// GET one product, PUT update, DELETE product
app.route('/products/:id')
  .get((req, res) => {
    const product = products.find(p => p.id === parseInt(req.params.id));
    if (product) {
      res.json(product);
    } else {
      res.status(404).send('Product not found');
    }
  })
  .put((req, res) => {
    const product = products.find(p => p.id === parseInt(req.params.id));
    if (product) {
      Object.assign(product, req.body);
      res.json(product);
    } else {
      res.status(404).send('Product not found');
    }
  })
  .delete((req, res) => {
    const index = products.findIndex(p => p.id === parseInt(req.params.id));
    if (index !== -1) {
      const deletedProduct = products.splice(index, 1);
      res.json(deletedProduct);
    } else {
      res.status(404).send('Product not found');
    }
  });

// Start server
app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});