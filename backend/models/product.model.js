const db = require("../config/database");
const { sanitizeText } = require("../utils/sanitize.js");

const getAll = async () => {
    const [rows] = await db.query(`
        SELECT
            id,
            name,
            created_at,
            updated_at
        FROM products
        ORDER BY name
    `);

    return rows;
};

const getById = async (id) => {
    const [rows] = await db.query(`
        SELECT
            id,
            name,
            created_at,
            updated_at
        FROM products
        WHERE id = ?
    `, [id]);

    return rows[0];
};

const getDepositsUsingProduct = async (productId) => {
    const [rows] = await db.query(`
        SELECT
            id,
            name
        FROM deposits
        WHERE current_product_id = ?
          AND deleted_at IS NULL
    `, [productId]);

    return rows;
};

const findByName = async (name) => {
    const [rows] = await db.query(`
        SELECT id, name
        FROM products
        WHERE name = ?
        LIMIT 1
    `, [name]);

    return rows[0];
};

const create = async ({ name }) => {
    const safeName = sanitizeText(name);
    const id = require("crypto").randomUUID();

    await db.query(`
        INSERT INTO products (
            id,
            name
        )
        VALUES (?, ?)
    `, [id, safeName]);

    return id;
};

const update = async (id, { name }) => {
    const safeName = sanitizeText(name);
    const [result] = await db.query(`
        UPDATE products
        SET
            name = ?
        WHERE id = ?
    `, [safeName, id]);

    return result.affectedRows;
};

const remove = async (id) => {
    const [result] = await db.query(`
        DELETE FROM products
        WHERE id = ?
    `, [id]);

    return result.affectedRows;
};

module.exports = {
    getAll,
    getById,
    getDepositsUsingProduct,
    findByName,
    create,
    update,
    remove
};
