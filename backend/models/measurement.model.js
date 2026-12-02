const db = require("../config/database");

const normalizeMeasurement = (measurement) => {
    if (!measurement) {
        return null;
    }

    return {
        ...measurement,

        raw_value:
            measurement.raw_value !== null
                ? Number(measurement.raw_value)
                : null,

        distance:
            measurement.distance !== null
                ? Number(measurement.distance)
                : null,

        liters:
            measurement.liters !== null
                ? Number(measurement.liters)
                : null,

        percentage:
            measurement.percentage !== null
                ? Number(measurement.percentage)
                : null,
    };
};

const create = async ({
    id,
    deposit_id,
    raw_value,
    distance,
    liters,
    percentage,
    source,
    measured_at
}) => {
    await db.query(
        `
        INSERT INTO measurements (
            id,
            deposit_id,
            raw_value,
            distance,
            liters,
            percentage,
            source,
            measured_at
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        `,
        [
            id,
            deposit_id,
            raw_value,
            distance,
            liters,
            percentage,
            source,
            measured_at
        ]
    );

    return id;
};

const getLatestByDeposit = async (depositId) => {
    const [rows] = await db.query(
        `
        SELECT
            id,
            deposit_id,
            raw_value,
            distance,
            liters,
            percentage,
            source,
            measured_at
        FROM measurements
        WHERE deposit_id = ?
        ORDER BY measured_at DESC
        LIMIT 1
        `,
        [depositId]
    );

    return normalizeMeasurement(rows[0]);
};

const getHistoryByDeposit = async (depositId) => {
    const [rows] = await db.query(
        `
        SELECT
            id,
            deposit_id,
            raw_value,
            distance,
            liters,
            percentage,
            source,
            measured_at
        FROM measurements
        WHERE deposit_id = ?
        ORDER BY measured_at DESC
        `,
        [depositId]
    );

    return rows.map(normalizeMeasurement);
};

module.exports = {
    create,
    getLatestByDeposit,
    getHistoryByDeposit
};