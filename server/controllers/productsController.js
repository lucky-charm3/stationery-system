const Product = require('../models/productModel');
const mongoose = require('mongoose');

const createProduct = async (req, res) => {
    try {
        const {
            name,
            category, 
            price,
            stock    
        } = req.body;

        const created_by = req.user._id || 'Unknown';

        const productExists = await Product.findOne({ name });
        
        if (productExists) {
            return res.status(409).json({ message: 'Product already exists' });
        }

        const product = await Product.create({
            name,
            category, 
            stock,
            price,
            created_by
        });

        res.status(201).json({ product: product,
             message: 'Product created successfully' });
    } 
    catch (error) {
        console.log('Product create error ', error.message);
        res.status(500).json({ message: 'Internal server error' });
    }
};

const getProducts = async (req, res) => {
    try {
        const { search, category, page = 1, limit = 10 } = req.query;

        const skip = (Number(page) - 1) * Number(limit);

        let filterQuery = {};

        if (search) {
            filterQuery.name = { $regex: search, $options: 'i' }; 
        }

        if (category) {
            filterQuery.category = category;
        }

        const products = await Product.find(filterQuery)
            .populate('created_by', 'name')
            .skip(skip)
            .limit(Number(limit))
            .sort({ createdAt: -1 });

        const total = await Product.countDocuments(filterQuery);

        if (products.length === 0) {
            return res.status(200).json({
                products: [],
                message: 'No products found matching criteria',
                total: 0,
                totalPages: 0 
            });
        }

        res.status(200).json({
            products: products,
            message: 'Products successfully fetched',
            total,
            totalPages: Math.ceil(total / Number(limit))
        });
    } 
    catch (error) {
        console.log('Get products error ', error.message);
        res.status(500).json({ message: 'Internal server error' });
    }
};

const getProduct = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            console.log('Invalid mongoose id format');
            return res.status(400).json({ message: 'Invalid product ID format' }); 
        }

        const product = await Product.findById(id).populate('created_by', 'name');

        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }

        res.status(200).json({ product: product, message: 'Product fetched successfully' });
    } 
    catch (error) 
    {
        console.log('Get product error ', error.message);
        res.status(500).json({ message: 'Internal server error' });
    }
};

const updateProduct = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ message: 'Invalid product ID format' });
        }

        const {
            name,
            category,
            stock,
            price
        } = req.body;

        const product = await Product.findByIdAndUpdate(id, {
            name,
            category,
            originalStock,
            remainingStock,
            originalPrice,
            sellingPrice
        }, { new: true });

        if (!product) {
            return res.status(400).json({ message: 'Failed to update product' });
        }

        res.status(200).json({ message: 'Product updated successfully', product: product });
    } 
    catch (error) {
        console.log('Update product error ', error.message);
        res.status(500).json({ message: 'Internal server error' });
    }
};

const deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ message: 'Invalid product ID format' });
        }

        const product = await Product.findByIdAndDelete(id);

        if (!product) {
            return res.status(400).json({ message: 'Failed to delete product' });
        }
        res.status(200).json({ message: 'Product deleted successfully ✅', product: product });
    }
     catch (error) {
        console.log('Delete product error ', error.message);
        res.status(500).json({ message: 'Internal server error' });
    }
};

module.exports = {
    createProduct,
    getProducts,
    getProduct,
    updateProduct,
    deleteProduct
};