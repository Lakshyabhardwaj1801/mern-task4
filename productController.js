const Product = require('../models/Product');

exports.createProduct = async (req, res) => {
  try {
    const data = req.body;
    if (req.file && req.file.path) data.image = req.file.path;
    const product = await Product.create(data);
    res.status(201).json(product);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getAllProducts = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page -1)*limit;
    const query = req.query.search ? { $text: { $search: req.query.search } } : {};
    const [products, total] = await Promise.all([
      Product.find(query).skip(skip).limit(limit).select('name price image description'),
      Product.countDocuments(query)
    ]);
    res.json({
      data: products,
      pagination: { currentPage: page, totalPages: Math.ceil(total/limit), totalItems: total }
    });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};

exports.getProductById = async (req, res) => {
  try {
    const p = await Product.findById(req.params.id);
    if (!p) return res.status(404).json({ error: 'Not found' });
    res.json(p);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};

exports.updateProduct = async (req, res) => {
  try {
    const data = req.body;
    if (req.file && req.file.path) data.image = req.file.path;
    const p = await Product.findByIdAndUpdate(req.params.id, data, { new: true });
    if (!p) return res.status(404).json({ error: 'Not found' });
    res.json(p);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    const p = await Product.findByIdAndDelete(req.params.id);
    if (!p) return res.status(404).json({ error: 'Not found' });
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
