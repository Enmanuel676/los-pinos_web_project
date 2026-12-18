const Product = require("../models/Product");
const catalog = require("../data/products.json");

async function getProducts(req, res, next) {
    try {
        const products = process.env.MONGODB_URI
            ? await Product.find().sort({ order: 1, slug: 1 }).select("-_id -__v -order").lean()
            : catalog;
        res.json(products);
    } catch (error) {
        next(error);
    }
}

module.exports = { getProducts };
