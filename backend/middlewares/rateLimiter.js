const rateLimitMap = new Map();

/**
 * Simple memory-based rate limiter middleware
 * @param {number} windowMs - Time window in milliseconds
 * @param {number} max - Maximum number of requests allowed in the window
 * @param {string} message - Error message to return when limit is exceeded
 */
const rateLimiter = (windowMs = 15 * 60 * 1000, max = 5, message = 'Too many requests, please try again later.') => {
    return (req, res, next) => {
        const ip = req.ip;
        const now = Date.now();

        if (!rateLimitMap.has(ip)) {
            rateLimitMap.set(ip, { count: 1, resetTime: now + windowMs });
            return next();
        }

        const rateData = rateLimitMap.get(ip);

        if (now > rateData.resetTime) {
            // Window has expired, reset
            rateLimitMap.set(ip, { count: 1, resetTime: now + windowMs });
            return next();
        }

        if (rateData.count >= max) {
            return res.status(429).json({ error: message });
        }

        rateData.count += 1;
        rateLimitMap.set(ip, rateData);
        next();
    };
};

module.exports = rateLimiter;
