const { z } = require("zod");

const createMeasurementSchema = z.object({
    deposit_id: z.string().uuid("Invalid deposit ID"),

    raw_value: z.number(),

    distance: z
        .number()
        .nonnegative()
        .nullable()
        .optional(),

    liters: z
        .number()
        .nonnegative()
        .nullable()
        .optional(),

    percentage: z
        .number()
        .min(0)
        .max(100)
        .nullable()
        .optional(),

    source: z
        .string()
        .trim()
        .min(1)
        .max(50)
        .default("modbus")
});

module.exports = {
    createMeasurementSchema
};