import api from "./axios";

export const getDeposits = async () => {
    const response = await api.get("/deposits");
    return response.data;
};

export const getDeposit = async (id) => {
    const response = await api.get(`/deposits/${id}`);
    return response.data;
};

export const createDeposit = async (data) => {
    const response = await api.post("/deposits", data);
    return response.data;
};

export const updateDeposit = async (id, data) => {
    const response = await api.put(`/deposits/${id}`, data);
    return response.data;
};

export const deleteDeposit = async (id) => {
    const response = await api.delete(`/deposits/${id}`);
    return response.data;
};