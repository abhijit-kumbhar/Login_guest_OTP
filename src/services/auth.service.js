// const Guest = require("../models/guest.model");
// const Customer = require("../models/customer.model");
// const { generateOTP } = require("../utils/otp.util");
// const OTPStore = require("../utils/otp.store");
// const { sendWhatsAppOTP } = require("../utils/whatsapp.util");
// const { createJWE } = require("../utils/jwe.util");

// exports.sendOTP = async (mobile) => {
//   const guest = await Guest.findByMobile(mobile);

//   if (guest) {
//     await Guest.incrementLoginCount(guest.guest_id);
//   } else {
//     const customer = await Customer.findByMobile(mobile);
//     if (customer) {
//       await Customer.incrementLoginCount(customer.customer_id);
//     } else {
//       await Customer.createCustomer(mobile);
//     }
//   }

//   const otp = generateOTP();
//   OTPStore.saveOTP(mobile, otp);
//   await sendWhatsAppOTP(mobile, otp);
// };

// exports.verifyOTP = async (mobile, otp) => {
//   const result = OTPStore.verifyOTP(mobile, otp);
//   if (!result.valid) throw new Error(result.message);

//   return await createJWE({
//     mobile,
//     verified: true,
//   });
// };
