const crypto = require("crypto");

const measurementModel = require("../models/measurement.model.js");
const depositModel = require("../models/deposit.model.js");
const AppError = require("../errors/AppErrors.js");

const createMeasurement = async (data) => {
    const deposit = await depositModel.getById(data.deposit_id);

    if (!deposit) {
        throw new AppError("Deposit not found", 404);
    }

    const id = crypto.randomUUID();
    const measuredAt = new Date();

    await measurementModel.create({
        id,
        ...data,
        measured_at: measuredAt
    });

    return measurementModel.getLatestByDeposit(
        data.deposit_id
    );
};

const getLatestMeasurement = async (depositId) => {
    const deposit = await depositModel.getById(depositId);

    if (!deposit) {
        throw new AppError("Deposit not found", 404);
    }

    return measurementModel.getLatestByDeposit(
        depositId
    );
};

const getMeasurementHistory = async (depositId) => {
    const deposit = await depositModel.getById(depositId);

    if (!deposit) {
        throw new AppError("Deposit not found", 404);
    }

    return measurementModel.getHistoryByDeposit(
        depositId
    );
};

module.exports = {
    createMeasurement,
    getLatestMeasurement,
    getMeasurementHistory
};