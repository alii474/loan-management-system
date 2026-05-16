/**
 * Manual validation middleware
 * @param {Object} schema - Validation schema { field: { required: boolean, pattern: RegExp, min: number, max: number } }
 */
const validate = (schema) => {
    return (req, res, next) => {
        const errors = [];
        const data = req.body;

        for (const field in schema) {
            const rules = schema[field];
            const value = data[field];

            // Required check
            if (rules.required && (value === undefined || value === null || value === '')) {
                errors.push(`${field} is required`);
                continue;
            }

            if (value !== undefined && value !== null && value !== '') {
                // Pattern check (Regex)
                if (rules.pattern && !rules.pattern.test(value)) {
                    errors.push(`${field} is invalid format`);
                }

                // Min length check
                if (rules.minLength && String(value).length < rules.minLength) {
                    errors.push(`${field} must be at least ${rules.minLength} characters`);
                }

                // Max length check
                if (rules.maxLength && String(value).length > rules.maxLength) {
                    errors.push(`${field} must be at most ${rules.maxLength} characters`);
                }

                // Min value check (numeric)
                if (rules.min !== undefined && parseFloat(value) < rules.min) {
                    errors.push(`${field} must be at least ${rules.min}`);
                }

                // Max value check (numeric)
                if (rules.max !== undefined && parseFloat(value) > rules.max) {
                    errors.push(`${field} must be at most ${rules.max}`);
                }
            }
        }

        if (errors.length > 0) {
            return res.status(400).json({ error: errors[0], allErrors: errors });
        }

        next();
    };
};

// Common schemas
const schemas = {
    signup: {
        name: { required: true, minLength: 2 },
        email: { required: true, pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/ },
        password: { required: true, minLength: 6 },
        cnicNumber: { required: true, pattern: /^\d{5}-\d{7}-\d{1}$|^\d{13}$/ },
        phoneNumber: { required: true },
        homeAddress: { required: true },
        permanentAddress: { required: true }
    },
    login: {
        identifier: { required: true },
        password: { required: true }
    },
    applyLoan: {
        amount: { required: true, min: 100 },
        interestRate: { required: true, min: 0.1, max: 100 },
        duration: { required: true, min: 1, max: 360 }
    }
};

module.exports = { validate, schemas };
