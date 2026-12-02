const { sanitizeValue } = require("../utils/sanitize.js");

const validate = (schema, source = "body") => {
    return (req, res, next) => {
        const target = sanitizeValue(req[source] || {});
        const result = schema.safeParse(target);

        if (!result.success) {
            return res.status(400).json({
                message: "Validation failed",
                errors: result.error.issues.map((issue) => ({
                    field: issue.path.join("."),
                    message: issue.message
                }))
            });
        }

        req[source] = result.data;

        next();
    };
};

module.exports = validate;