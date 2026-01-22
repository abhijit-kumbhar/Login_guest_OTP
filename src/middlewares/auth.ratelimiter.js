
const rateLimit = require("express-rate-limit");

exports.otpRateLimiter = rateLimit({
  windowMs: 5 * 60 * 1000, // 5 minutes
  max: 3,                  // max 3 requests
  keyGenerator: (req) => req.body.mobile || req.ip,
  message: { message: "Too many OTP requests. Try after 5 minutes" },
});
