const router = require("express").Router();
const { z } = require("zod");

const depositController = require("../controllers/deposit.controller");
const validate = require("../middleware/validate");
const asyncHandler = require("../middleware/asyncHandler");

const {
    createDepositSchema,
    updateDepositSchema
} = require("../schemas/deposit.schema");

const uuidParamsSchema = z.object({
    id: z.string().uuid("Invalid deposit ID"),
});

router.get(
    "/",
    asyncHandler(depositController.getDeposits)
);

router.get(
    "/:id",
    validate(uuidParamsSchema, "params"),
    asyncHandler(depositController.getDeposit)
);

router.post(
    "/",
    validate(createDepositSchema),
    asyncHandler(depositController.createDeposit)
);

router.put(
    "/:id",
    validate(uuidParamsSchema, "params"),
    validate(updateDepositSchema),
    asyncHandler(depositController.updateDeposit)
);

router.delete(
    "/:id",
    validate(uuidParamsSchema, "params"),
    asyncHandler(depositController.deleteDeposit)
);

module.exports = router;