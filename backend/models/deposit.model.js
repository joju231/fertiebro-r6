const crypto = require("crypto");
const db = require("../config/database");
const { sanitizeText } = require("../utils/sanitize.js");

const randomUUID = () => {
    return crypto.randomUUID();
};

const normalizeDeposit = (deposit) => {
    if (!deposit) {
        return null;
    }

    return {
        id: deposit.id,
        name: deposit.name,

        height: Number(deposit.height),
        diameter: Number(deposit.diameter),
        max_capacity: Number(deposit.max_capacity),

        product: deposit.product_id
            ? {
                  id: deposit.product_id,
                  name: deposit.product_name,
              }
            : null,

        measurement: deposit.measurement_id
            ? {
                  id: deposit.measurement_id,
                  raw_value:
                      deposit.raw_value !== null
                          ? Number(deposit.raw_value)
                          : null,
                  distance:
                      deposit.distance !== null
                          ? Number(deposit.distance)
                          : null,
                  liters:
                      deposit.liters !== null
                          ? Number(deposit.liters)
                          : null,
                  percentage:
                      deposit.percentage !== null
                          ? Number(deposit.percentage)
                          : null,
                  source: deposit.source,
                  measured_at: deposit.measured_at,
              }
            : null,
    };
};

const getAll = async () => {
    const [rows] = await db.query(`
        SELECT
            d.id,
            d.name,
            d.height,
            d.diameter,
            d.max_capacity,
            d.current_product_id,

            p.id AS product_id,
            p.name AS product_name,

            m.id AS measurement_id,
            m.raw_value,
            m.distance,
            m.liters,
            m.percentage,
            m.source,
            m.measured_at

        FROM deposits d

        LEFT JOIN products p
            ON d.current_product_id = p.id

        LEFT JOIN measurements m
            ON m.id = (
                SELECT m2.id
                FROM measurements m2
                WHERE m2.deposit_id = d.id
                ORDER BY m2.measured_at DESC
                LIMIT 1
            )

        WHERE d.deleted_at IS NULL
    `);

    return rows.map(normalizeDeposit);
};

const getById = async (id) => {
    const [rows] = await db.query(`
        SELECT
            d.id,
            d.name,
            d.height,
            d.diameter,
            d.max_capacity,
            d.current_product_id,
            p.name AS current_product
        FROM deposits d
        LEFT JOIN products p
            ON d.current_product_id = p.id
        WHERE d.id = ?
          AND d.deleted_at IS NULL
    `, [id]);

    return normalizeDeposit(rows[0]);
};

const findByName = async (name) => {
    const [rows] = await db.query(`
        SELECT
            id,
            name,
            deleted_at
        FROM deposits
        WHERE name = ?
        LIMIT 1
    `, [name]);

    return normalizeDeposit(rows[0]);
};

const create = async (data) => {
    const {
        name,
        height,
        diameter,
        max_capacity,
        current_product_id
    } = data;

    const id = randomUUID();
    const safeName = sanitizeText(name);

    await db.query(`
        INSERT INTO deposits (
            id,
            name,
            height,
            diameter,
            max_capacity,
            current_product_id
        )
        VALUES (?, ?, ?, ?, ?, ?)
    `, [
        id,
        safeName,
        height,
        diameter,
        max_capacity,
        current_product_id ?? null
    ]);

    return id;
};

const update = async (id, data) => {
    const {
        name,
        height,
        diameter,
        max_capacity,
        current_product_id
    } = data;

    const safeName = sanitizeText(name);

    const [result] = await db.query(`
        UPDATE deposits
        SET
            name = ?,
            height = ?,
            diameter = ?,
            max_capacity = ?,
            current_product_id = ?
        WHERE id = ?
    `, [
        safeName,
        height,
        diameter,
        max_capacity,
        current_product_id ?? null,
        id
    ]);

    return result.affectedRows;
};

const remove = async (id) => {
    const [result] = await db.query(
        `
        UPDATE deposits
        SET deleted_at = NOW()
        WHERE id = ?
          AND deleted_at IS NULL
        `,
        [id]
    );

    return result.affectedRows;
};

module.exports = {
    getAll,
    getById,
    findByName,
    create,
    update,
    remove
};