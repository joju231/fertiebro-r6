const router = require("express").Router();
const { z } = require("zod");

const measurementController = require("../controllers/measurement.controller");
const validate = require("../middleware/validate");
const asyncHandler = require("../middleware/asyncHandler");

const {
    createMeasurementSchema
} = require("../schemas/measurement.schema");

const uuidParamsSchema = z.object({
    id: z.string().uuid("Invalid deposit ID"),
});

router.post(
    "/",
    validate(createMeasurementSchema),
    asyncHandler(measurementController.createMeasurement)
);

router.get(
    "/deposit/:id/latest",
    validate(uuidParamsSchema, "params"),
    asyncHandler(measurementController.getLatestMeasurement)
);

router.get(
    "/deposit/:id/history",
    validate(uuidParamsSchema, "params"),
    asyncHandler(measurementController.getMeasurementHistory)
);

module.exports = router;