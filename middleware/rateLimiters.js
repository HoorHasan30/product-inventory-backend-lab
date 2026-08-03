const rateLimiter = require('express-rate-limit')

const standardRateLimiter = rateLimiter({
    windowMs: 15 * 60 * 1000, // 15 minutes
    limit: 5, // Limit each IP to 100 requests per `window` (here, per 15 minutes).
    standardHeaders: 'draft-8', // draft-6: `RateLimit-*` headers; draft-7 & draft-8: combined `RateLimit` header
    message:{
        message: "Too Many requests. Please try again later"
    }
})

module.exports = {
    standardRateLimiter
}