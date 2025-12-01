////logic for the router is done here
const { get } = require('mongoose')
const Product = require('../models/Product')

//create product
const createProduct = async( req, res) => {
    try {

        //Someone sends info about a new book in req.body
        //Book.create() writes that book into the database.
        // Then we send it back with a 200 OKAYYY status.
        const product = await Product.create(req.body)
        res.status(201).json(product)
    } catch (error) {
        res.status(400).json({error: error.message})
    }
}

//get all products
const getAllProducts = async(req, res) => {
    try {
        const { category, minPrice, maxPrice, sortBy, page = 1, limit = 10 } = req.query;

        const filter= {};

         if (category) {
            filter.category = category;
        }

        if (minPrice || maxPrice) {
            filter.price = {};

            if (minPrice) {
                filter.price.$gte = Number(minPrice);
            }

            if (maxPrice) {
                filter.price.$lte = Number(maxPrice);
            }
        }

          let sort = {};

        if (sortBy) {
            // sortBy looks like: "price_asc"
            const parts = sortBy.split("_"); 
            const field = parts[0];         // "price"
            const order = parts[1];         // "asc" or "desc"

            if (order === "desc") {
                sort[field] = -1;
            } else {
                sort[field] = 1;
            }
        }

         const skip = (page - 1) * limit;

        const products = await Product.find(filter)
            .sort(sort)
            .skip(skip)
            .limit(limit);

        res.json(products);

    } catch (error) {
        res.status(500).json({error: error.message})
    }
}

//get a product by ID
const getProductById = async(req, res) => {
    try {
        const product = await Product.findById(req.params.id)
        if(!product) return res.status(404).json({message: "Product not found"})
            res.json(product)
    } catch (error) {
        res.status(500).json({error: error.message})
    }
}

//deleteProduct
const deleteProduct = async (req, res) => {
    try {
        const removeProduct = await Product.findByIdAndDelete(req.params.id)
        res.json(`Removed Product : ${removeProduct.title}`)
    } catch (error) {
        res.status(404).json({error: error.message})
    }
}


//updateProduct
const updateProduct = async(req, res) => {
    try {
        const updateProduct = await Product.findByIdAndUpdate(
            req.params.id, 
            req.body, 
            {new: true})
        if(!updateProduct) return res.status(400).json({error: "Book not found"})
        res.json(updateProduct)
    } catch (error) {
       res.status(404).json({error: error.message})
    }
}

module.exports = {createProduct, getAllProducts, getProductById, deleteProduct, updateProduct}