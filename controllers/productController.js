const db = require("../db");

// Get all products
exports.getAllProducts = (req, res) => {
  db.query("SELECT * FROM products", (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
};

// Get product by ID
exports.getProductById = (req, res) => {
  db.query(
    "SELECT * FROM products WHERE id = ?",
    [req.params.id],
    (err, results) => {
      if (err) return res.status(500).send(err);
      if (results.length === 0)
        return res.status(404).send({ message: "Product not found" });
      res.json(results[0]);
    }
  );
};

// Create product
exports.createProduct = (req, res) => {
  const { name, price, description } = req.body;
  db.query(
    "INSERT INTO products (name, price, description) VALUES (?, ?, ?)",
    [name, price, description],
    (err, result) => {
      if (err) return res.status(500).send(err);
      res.status(201).send({ id: result.insertId, name, price, description });
    }
  );
};

// Update product
exports.updateProduct = (req, res) => {
  const { name, price, description } = req.body;
  db.query(
    "UPDATE products SET name = ?, price = ?, description = ? WHERE id = ?",
    [name, price, description, req.params.id],
    (err, result) => {
      if (err) return res.status(500).send(err);
      res.send({ message: "Product updated successfully" });
    }
  );
};

// Delete product
exports.deleteProduct = (req, res) => {
  db.query(
    "DELETE FROM products WHERE id = ?",
    [req.params.id],
    (err, result) => {
      if (err) return res.status(500).send(err);
      res.send({ message: "Product deleted successfully" });
    }
  );
};
