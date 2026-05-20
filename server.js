const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(bodyParser.json());
let products = [
    { id: 1, name: "Laptop", price: 50000, category: "Electronics" },
    { id: 2, name: "Smart Watch", price: 5000, category: "Gadgets" }
];

let orders = [];
app.get('/api/products', (req, res) => {
    res.json(products);
});
app.post('/api/admin/add-product', (req, res) => {
    const newProduct = req.body;
    products.push(newProduct);
    res.status(201).json({ message: "Product added successfully!" });
});
app.post('/api/orders', (req, res) => {
    const order = req.body;
    orders.push(order);
    res.status(201).json({ message: "Order placed!", orderId: orders.length });
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));