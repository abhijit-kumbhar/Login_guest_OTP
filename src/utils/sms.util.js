const axios = require("axios");

const MSG91_AUTH_KEY = "362180AiTmgqQV467e67087P1";
const MSG91_SENDER = "MISCOT";
const MSG91_ROUTE = "4";
const MSG91_DLT_TE_ID = "1707176447958254433";
const MSG91_API_URL = "http://api.msg91.com/api/sendhttp.php";

exports.sendOtpSms = async (mobile, otp) => {
  const message = `Welcome to Plannix Family!\nYour One Time code is: ${otp}. Please use this code to securely complete your process.\n\nMICRO INTEGRATED SEMICONDUCTOR SYSTEMS PRIVATE LIMITED`;

  const params = new URLSearchParams();
  params.append("authkey", MSG91_AUTH_KEY);
  params.append("mobiles", "91" + mobile);
  params.append("message", message);
  params.append("sender", MSG91_SENDER);
  params.append("route", MSG91_ROUTE);
  params.append("response", "json");
  params.append("DLT_TE_ID", MSG91_DLT_TE_ID);

  try {
    const res = await axios.post(MSG91_API_URL, params);
    console.log("OTP SMS sent:", res.data);
    console.log("OTP SMS sent:", otp);
    return true;
  } catch (err) {
    console.error("Error sending OTP SMS:", err.message);
    return false;
  }
};
