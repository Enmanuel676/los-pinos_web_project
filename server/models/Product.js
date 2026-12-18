const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
    slug: { type: String, required: true, unique: true },
    category: {
        type: String,
        required: true,
        enum: ["criolla", "bebidas", "italiana", "hamburguesas"],
    },
    name: { type: String, required: true },
    image: { type: String, required: true },
    alt: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
    ingredients: { type: String, required: true },
    order: { type: Number, required: true },
});

module.exports = mongoose.model("Product", productSchema);
