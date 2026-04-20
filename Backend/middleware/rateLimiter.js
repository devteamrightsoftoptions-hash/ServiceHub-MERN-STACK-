const rateLimitMap = new Map();

/**
 * Basic in-memory rate limiter to prevent spamming booking attempts.
 * 
 * @param {Object} options - { limit: Number, windowMs: Number }
 */
export const rateLimiter = (options = { limit: 5, windowMs: 60000 }) => {
  return (req, res, next) => {
    const userId = req.user?.userId || req.ip;
    const now = Date.now();

    if (!rateLimitMap.has(userId)) {
      rateLimitMap.set(userId, { count: 1, firstRequest: now });
      return next();
    }

    const userData = rateLimitMap.get(userId);

    // If window expired, reset
    if (now - userData.firstRequest > options.windowMs) {
      rateLimitMap.set(userId, { count: 1, firstRequest: now });
      return next();
    }

    // Increment count
    userData.count++;

    if (userData.count > options.limit) {
      return res.status(429).json({
        success: false,
        message: "Too many requests. Please try again later.",
      });
    }

    next();
  };
};

export default rateLimiter;
