import api from "./axios";

export const getLatestMeasurement = async (depositId) => {
    const response = await api.get(
        `/measurements/deposit/${depositId}/latest`
    );

    return response.data;
};

export const getMeasurementHistory = async (depositId) => {
    const response = await api.get(
        `/measurements/deposit/${depositId}/history`
    );

    return response.data;
};