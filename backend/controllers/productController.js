const Product = require("../models/Product");

// Add product
exports.addProduct = async (req,res) => {
    const product = await Product.create(req.body);
    res.status(201).json(product);
};

// Get all products
exports.getProducts = async (req,res) => {
    const products = await Product.find();
    res.json(products);
};

// Get product by id
exports.getProductById = async (req,res) => {
    const product = await Product.findById(req.params.id);
    res.json(product);
};

// Update product
exports.updateProduct = async (req,res) => {
    const product = await Product.findByIdAndUpdate(
        req.params.id,
        req.body,
        {new:true}
    );
    res.json(product);
};

// Delete product
exports.deleteProduct = async (req,res) => {
    await Product.findByIdAndDelete(req.params.id);
    res.json({message:"Product deleted"});
};

// Search product
exports.searchProduct = async (req,res) => {
    const name = req.query.name;
    const products = await Product.find({productName: name});
    res.json(products);
};

// Filter category
exports.filterCategory = async (req,res) => {
    const category = req.query.category;
    const products = await Product.find({category});
    res.json(products);
};