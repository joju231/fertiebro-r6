const router = require("express").Router();

const productController =
    require("../controllers/product.controller.js");

const validate =
    require("../middleware/validate.js");

const asyncHandler =
    require("../middleware/asyncHandler.js");

const { z } = require("zod");

const {
    createProductSchema,
    updateProductSchema,
} = require("../schemas/product.schema.js");

const uuidParamsSchema = z.object({
    id: z.string().uuid("Invalid product ID"),
});

router.get(
    "/",
    asyncHandler(productController.getProducts)
);

router.get(
    "/:id",
    validate(uuidParamsSchema, "params"),
    asyncHandler(productController.getProduct)
);

router.post(
    "/",
    validate(createProductSchema),
    asyncHandler(productController.createProduct)
);

router.put(
    "/:id",
    validate(uuidParamsSchema, "params"),
    validate(updateProductSchema),
    asyncHandler(productController.updateProduct)
);

router.delete(
    "/:id",
    validate(uuidParamsSchema, "params"),
    asyncHandler(productController.deleteProduct)
);

module.exports = router;