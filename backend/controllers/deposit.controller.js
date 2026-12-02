const depositService = require("../services/deposit.service");

const getDeposits = async (req, res) => {
    const deposits = await depositService.getAllDeposits();

    res.status(200).json(deposits);
};

const getDeposit = async (req, res) => {
    const { id } = req.params;

    const deposit = await depositService.getDepositById(id);

    res.status(200).json(deposit);
};

const createDeposit = async (req, res) => {
    const deposit = await depositService.createDeposit(req.body);

    res.status(201).json(deposit);
};

const updateDeposit = async (req, res) => {
    const { id } = req.params;

    const deposit = await depositService.updateDeposit(
        id,
        req.body
    );

    res.status(200).json(deposit);
};

const deleteDeposit = async (req, res) => {
    const { id } = req.params;

    await depositService.deleteDeposit(id);

    res.status(204).send();
};

module.exports = {
    getDeposits,
    getDeposit,
    createDeposit,
    updateDeposit,
    deleteDeposit
};