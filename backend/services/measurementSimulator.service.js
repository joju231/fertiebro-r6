const measurementService = require("./measurement.service");
const { broadcastMeasurement } = require("./websocket.service");
const depositModel = require("../models/deposit.model");

const measurements = new Map();

const startMeasurementSimulator = () => {
    setInterval(async () => {
        try {
            const deposits = await depositModel.getAll();

            for (const deposit of deposits) {
                let percentage = measurements.get(deposit.id);

                if (percentage === undefined) {
                    percentage = Math.random() * 100;
                }

                const variation = Math.random() * 4 - 2;

                percentage += variation;

                percentage = Math.max(
                    0,
                    Math.min(100, percentage)
                );

                const liters =
                    (percentage / 100) *
                    deposit.max_capacity;

                const distance = calculateDistance(
                    deposit.height,
                    percentage
                );

                const measurementData = {
                    deposit_id: deposit.id,
                    raw_value: distance,
                    distance,
                    liters: Number(
                        liters.toFixed(2)
                    ),
                    percentage: Number(
                        percentage.toFixed(2)
                    ),
                    source: "simulation"
                };

                measurements.set(
                    deposit.id,
                    percentage
                );

                try {
                    const measurement =
                        await measurementService
                            .createMeasurement(
                                measurementData
                            );

                    broadcastMeasurement({
                        depositId: deposit.id,
                        measurement
                    });
                } catch (error) {
                    console.error(
                        `Measurement error for ${deposit.name}:`,
                        error
                    );
                }
            }
        } catch (error) {
            console.error(
                "Measurement simulator error:",
                error
            );
        }
    }, 10000);
};

const calculateDistance = (
    height,
    percentage
) => {
    const productHeight =
        height * (percentage / 100);

    return Number(
        (height - productHeight).toFixed(2)
    );
};

module.exports = {
    startMeasurementSimulator,
};