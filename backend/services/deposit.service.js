const depositModel = require("../models/deposit.model.js");
const productModel = require("../models/product.model.js");
const AppError = require("../errors/AppErrors.js");

const getAllDeposits = async () => {
    return depositModel.getAll();
};

const getDepositById = async (id) => {
    const deposit = await depositModel.getById(id);

    if (!deposit) {
        throw new AppError("Deposit not found", 404);
    }

    return deposit;
};

const createDeposit = async (data) => {
    const existingDeposit = await depositModel.findByName(data.name);

    if (existingDeposit) {
        throw new AppError(
            "A deposit with this name already exists",
            409
        );
    }

    if (data.current_product_id) {
        const product =
            await productModel.getById(
                data.current_product_id
            );

        if (!product) {
            throw new AppError(
                "Product not found",
                404
            );
        }
    }

    const depositId = await depositModel.create(data);

    return depositModel.getById(depositId);
};

const updateDeposit = async (id, data) => {
    const existingDeposit = await depositModel.getById(id);

    if (!existingDeposit) {
        throw new AppError("Deposit not found", 404);
    }

    if (
        data.name &&
        data.name !== existingDeposit.name
    ) {
        const depositWithSameName =
            await depositModel.findByName(data.name);

        if (depositWithSameName) {
            throw new AppError(
                "A deposit with this name already exists",
                409
            );
        }
    }

    if (data.current_product_id) {
        const product =
            await productModel.getById(
                data.current_product_id
            );

        if (!product) {
            throw new AppError(
                "Product not found",
                404
            );
        }
    }

    await depositModel.update(id, data);

    return depositModel.getById(id);
};

const deleteDeposit = async (id) => {
    const existingDeposit = await depositModel.getById(id);

    if (!existingDeposit) {
        throw new AppError("Deposit not found", 404);
    }

    await depositModel.remove(id);
};

module.exports = {
    getAllDeposits,
    getDepositById,
    createDeposit,
    updateDeposit,
    deleteDeposit
};