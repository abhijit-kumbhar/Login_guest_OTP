const db = require("../config/db");

exports.findByMobile = async (mobile) => {
  const [rows] = await db.query(
    "SELECT * FROM customer_header_all WHERE mobile = ? AND status = 1",
    [mobile]
  );
  return rows[0];
};

exports.createCustomer = async (mobile) => {
  const [result] = await db.query(
    "INSERT INTO customer_header_all (mobile, login_count) VALUES (?, 1)",
    [mobile]
  );
  return { customer_id: result.insertId, mobile, login_count: 1 };
};

exports.incrementLoginCount = async (customer_id) => {
  await db.query(
    "UPDATE customer_header_all SET login_count = login_count + 1 WHERE customer_id = ?",
    [customer_id]
  );
};
