const mongoose = require("mongoose");
const connectDatabase = require("../config/database");
const Product = require("../models/Product");
const products = require("./products.json");

async function seed() {
    if (!process.env.MONGODB_URI) {
        throw new Error("Configura MONGODB_URI antes de importar el catálogo.");
    }
    await connectDatabase();
    await Product.bulkWrite(products.map((product, order) => ({
        updateOne: {
            filter: { slug: product.slug },
            update: { $setOnInsert: { ...product, order } },
            upsert: true,
        },
    })));
    console.log("Catálogo inicial importado.");
}

seed().catch(error => {
    console.error(error);
    process.exitCode = 1;
}).finally(() => mongoose.disconnect());
