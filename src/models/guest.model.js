const db = require("../config/db");

exports.findByMobile = async (mobile) => {
  const [rows] = await db.query("SELECT * FROM guest_header_all WHERE guest_mobile = ?", [mobile]);
  return rows[0] || null;
};

exports.incrementLoginCount = async (guest_id) => {
  await db.query("UPDATE guest_header_all SET login_count = login_count + 1 WHERE guest_id = ?", [guest_id]);
};
