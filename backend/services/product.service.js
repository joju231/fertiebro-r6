const productModel = require("../models/product.model.js");
const AppError = require("../errors/AppErrors.js");

const getAllProducts = async () => {
    return productModel.getAll();
};

const getProductById = async (id) => {
    const product = await productModel.getById(id);

    if (!product) {
        throw new AppError(
            "Product not found",
            404
        );
    }

    return product;
};

const createProduct = async (data) => {
    const existingProduct =
        await productModel.findByName(data.name);

    if (existingProduct) {
        throw new AppError(
            "A product with this name already exists",
            409
        );
    }

    const productId =
        await productModel.create(data);

    return productModel.getById(productId);
};

const updateProduct = async (id, data) => {
    const existingProduct = await productModel.getById(id);

    if (!existingProduct) {
        throw new AppError("Product not found", 404);
    }

    if (data.name && data.name !== existingProduct.name) {
        const productWithSameName = await productModel.findByName(data.name);

        if (productWithSameName) {
            throw new AppError(
                "A product with this name already exists",
                409
            );
        }
    }

    await productModel.update(id, data);

    return productModel.getById(id);
};

const deleteProduct = async (id) => {
    const product =
        await productModel.getById(id);

    if (!product) {
        throw new AppError(
            "Product not found",
            404
        );
    }

    const deposits =
        await productModel.getDepositsUsingProduct(id);

    if (deposits.length > 0) {
        throw new AppError(
            "Product is currently assigned to one or more deposits",
            409
        );
    }

    await productModel.remove(id);
};

module.exports = {
    getAllProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
};