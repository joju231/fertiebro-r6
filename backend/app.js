const express = require("express");
const cors = require("cors");

const depositRoutes = require("./routes/deposit.routes.js");
const measurementRoutes = require("./routes/measurement.routes");
const productRoutes = require("./routes/product.routes.js");

const errorHandler = require("./middleware/errorHandler.js");

const app = express();

app.disable("x-powered-by");

app.use(cors({
    origin: (origin, callback) => {
        const ACCEPTED_ORIGINS = [
            "http://localhost:5173"
        ];

        if (!origin || ACCEPTED_ORIGINS.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error("Not allowed by CORS"));
        }
    },
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
}));

app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: false, limit: "1mb" }));

app.use((req, res, next) => {
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("X-Frame-Options", "DENY");
    res.setHeader("Referrer-Policy", "no-referrer");
    res.setHeader(
        "Permissions-Policy",
        "geolocation=(), microphone=(), camera=()"
    );
    next();
});

app.use("/api/deposits", depositRoutes);
app.use("/api/measurements", measurementRoutes);
app.use("/api/products", productRoutes);

app.use((req, res) => {
    res.status(404).json({ message: "Not found" });
});

app.use(errorHandler);

module.exports = app;