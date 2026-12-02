const productService = require("../services/product.service.js");

const getProducts = async (req, res) => {
    const products =
        await productService.getAllProducts();

    res.status(200).json(products);
};

const getProduct = async (req, res) => {
    const { id } = req.params;

    const product =
        await productService.getProductById(id);

    res.status(200).json(product);
};

const createProduct = async (req, res) => {
    const product =
        await productService.createProduct(req.body);

    res.status(201).json(product);
};

const updateProduct = async (req, res) => {
    const { id } = req.params;

    const product =
        await productService.updateProduct(
            id,
            req.body
        );

    res.status(200).json(product);
};

const deleteProduct = async (req, res) => {
    const { id } = req.params;

    await productService.deleteProduct(id);

    res.status(204).send();
};

module.exports = {
    getProducts,
    getProduct,
    createProduct,
    updateProduct,
    deleteProduct,
};