const sanitizeText = (value) => {
    if (typeof value !== "string") {
        return value;
    }

    return value
        .replace(/[\u0000-\u001F\u007F]/g, "")
        .replace(/[<>]/g, "")
        .replace(/javascript:/gi, "")
        .trim();
};

const sanitizeValue = (value) => {
    if (Array.isArray(value)) {
        return value.map(sanitizeValue);
    }

    if (value && typeof value === "object") {
        return Object.fromEntries(
            Object.entries(value).map(([key, nestedValue]) => [
                key,
                sanitizeValue(nestedValue),
            ])
        );
    }

    return sanitizeText(value);
};

module.exports = {
    sanitizeText,
    sanitizeValue,
};
