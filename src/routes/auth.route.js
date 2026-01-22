const express = require("express");
const router = express.Router();
const { sendOtp, verifyOtp } = require("../controllers/auth.controller");
const { otpRateLimiter } = require("../middlewares/auth.ratelimiter");

router.post("/login", otpRateLimiter, sendOtp);
router.post("/verify-otp", verifyOtp);

module.exports = router;
