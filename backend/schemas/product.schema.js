const { z } = require("zod");

const createProductSchema = z.object({
    name: z
        .string()
        .trim()
        .min(1, "Product name is required")
        .max(100, "Product name is too long"),
});

const updateProductSchema = z.object({
    name: z
        .string()
        .trim()
        .min(1, "Product name is required")
        .max(100, "Product name is too long"),
});

module.exports = {
    createProductSchema,
    updateProductSchema,
};