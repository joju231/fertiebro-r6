const measurementService = require("../services/measurement.service");

const createMeasurement = async (req, res) => {
    const measurement =
        await measurementService.createMeasurement(req.body);

    res.status(201).json(measurement);
};

const getLatestMeasurement = async (req, res) => {
    const { id } = req.params;

    const measurement =
        await measurementService.getLatestMeasurement(id);

    res.status(200).json(measurement);
};

const getMeasurementHistory = async (req, res) => {
    const { id } = req.params;

    const measurements =
        await measurementService.getMeasurementHistory(id);

    res.status(200).json(measurements);
};

module.exports = {
    createMeasurement,
    getLatestMeasurement,
    getMeasurementHistory
};