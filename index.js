const express = require('express');

const app = express();
app.use(express.json());

let products = [];
let nextId = 1;

function validate({ name, price, description }, partial = false) {
  if ((!partial || name !== undefined) && (typeof name !== 'string' || !name.trim())) {
    return 'name must be a non-empty string';
  }
  if ((!partial || price !== undefined) && (!Number.isFinite(price) || price < 0)) {
    return 'price must be a non-negative number';
  }
  if (description !== undefined && typeof description !== 'string') {
    return 'description must be a string';
  }
  return null;
}

const findProduct = (id) => products.find((p) => p.id === Number(id));
const notFound = (res) => res.status(404).json({ error: 'Product not found' });

app.post('/products', (req, res) => {
  const body = req.body || {};
  const error = validate(body);
  if (error) return res.status(400).json({ error });

  const { name, price, description = '' } = body;
  const product = { id: nextId++, name: name.trim(), price, description };
  products.push(product);
  res.status(201).json(product);
});

app.get('/products', (req, res) => res.json(products));

app.get('/products/:id', (req, res) => {
  const product = findProduct(req.params.id);
  if (!product) return notFound(res);
  res.json(product);
});

app.put('/products/:id', (req, res) => {
  const product = findProduct(req.params.id);
  if (!product) return notFound(res);

  const body = req.body || {};
  const error = validate(body, true);
  if (error) return res.status(400).json({ error });

  const { name, price, description } = body;
  if (name !== undefined) product.name = name.trim();
  if (price !== undefined) product.price = price;
  if (description !== undefined) product.description = description;
  res.json(product);
});

app.delete('/products/:id', (req, res) => {
  const product = findProduct(req.params.id);
  if (!product) return notFound(res);
  products = products.filter((p) => p !== product);
  res.status(204).send();
});

app.use((err, req, res, next) => {
  const status = err.status || 500;
  res.status(status).json({ error: status === 400 ? 'Invalid JSON' : 'Server error' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
