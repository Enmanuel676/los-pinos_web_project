const app = require("../server/app");
const connectDatabase = require("../server/config/database");

let connection;

module.exports = async function products(req, res) {
    try {
        connection ??= connectDatabase();
        await connection;
    } catch (error) {
        connection = undefined;
        console.error(error);
        return res.status(500).json({ error: "Error interno del servidor" });
    }

    return app(req, res);
};
