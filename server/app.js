const express = require("express");
const productsRouter = require("./routes/products");

const app = express();

app.use(express.json());
app.use("/api/products", productsRouter);
app.use("/api", (req, res) => {
    res.status(404).json({ error: "Ruta no encontrada" });
});
app.use((error, req, res, next) => {
    console.error(error);
    res.status(500).json({ error: "Error interno del servidor" });
});

module.exports = app;
