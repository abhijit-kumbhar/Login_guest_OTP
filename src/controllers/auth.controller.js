const otpStore = require("../utils/otp.store");
const { generateOtp } = require("../utils/otp.util");
const { sendOtpSms } = require("../utils/sms.util");
const guestModel = require("../models/guest.model");
const customerModel = require("../models/customer.model");
const { generateToken } = require("../config/jwe");

exports.sendOtp = async (req, res) => {
    const { mobile } = req.body;
    if (!mobile) return res.status(400).json({ message: "Mobile required" });

    let user = await guestModel.findByMobile(mobile);
    let type = "guest";

    if (user) {
        await guestModel.incrementLoginCount(user.guest_id);
    } else {
        user = await customerModel.findByMobile(mobile);
        type = "customer";
        if (user) {
            await customerModel.incrementLoginCount(user.customer_id);
        } else {
            const customer_id = await customerModel.createCustomer(mobile);
            user = { customer_id };
        }
    }

    // OTP logic
    const otp = generateOtp();
    otpStore.set(mobile, {
        otp,
        expiresAt: Date.now() + 5 * 60 * 1000,
        retries: 0,
    });
    console.log("Temp OTP is ", otp)

      const sent = await sendOtpSms(mobile, otp);
    // const sent = await otp;
    if (!sent) return res.status(500).json({ message: "Failed to send OTP" });

    return res.json({ message: "OTP sent successfully" });
};

exports.verifyOtp = async (req, res) => {
    const { mobile, otp } = req.body;
    if (!mobile || !otp) return res.status(400).json({ message: "Mobile and OTP required" });

    const data = otpStore.get(mobile);
    if (!data) return res.status(400).json({ message: "OTP not found" });
    if (Date.now() > data.expiresAt) return res.status(400).json({ message: "OTP expired" });

    if (data.retries >= 3) return res.status(400).json({ message: "Max retries exceeded" });

    if (Number(otp) !== data.otp) {
        data.retries += 1;
        return res.status(400).json({ message: "Invalid OTP" });
    }

    otpStore.delete(mobile);

    const token = await generateToken({ mobile });
    console.log(token);
    res.json({ message: "Login successful", token });
};
