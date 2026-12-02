const { z } = require("zod");

const createDepositSchema = z.object({
    name: z
        .string()
        .trim()
        .min(1, "Name is required")
        .max(100, "Name cannot exceed 100 characters"),

    height: z
        .number()
        .positive("Height must be greater than 0"),

    diameter: z
        .number()
        .positive("Diameter must be greater than 0"),

    max_capacity: z
        .number()
        .positive("Maximum capacity must be greater than 0"),

    current_product_id: z
        .string()
        .uuid({ message: "Invalid product ID" })
        .nullable()
        .optional()
});

const updateDepositSchema = createDepositSchema;

module.exports = {
    createDepositSchema,
    updateDepositSchema
};