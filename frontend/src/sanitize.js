export const sanitizeInput = (value) => {
    if (typeof value !== "string") {
        return value;
    }

    return value
        .replace(/[\u0000-\u001F\u007F]/g, "")
        .replace(/[<>]/g, "")
        .replace(/javascript:/gi, "")
        .trim();
};
