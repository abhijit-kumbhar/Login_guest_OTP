const { verifyToken } = require("../config/jwe");

module.exports = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer "))
      throw { status: 401, message: "Token missing" };

    const token = authHeader.split(" ")[1];
    const decoded = await verifyToken(token);

    req.user = decoded;
    next();
  } catch (err) {
    next({ status: 401, message: "Unauthorized" });
  }
};
