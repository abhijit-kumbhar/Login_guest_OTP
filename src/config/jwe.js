// const { EncryptJWT, jwtDecrypt } = require("jose");

// const secret = new TextEncoder().encode(process.env.JWE_SECRET || "SUPER_SECRET_KEY");

// exports.createToken = async (payload) => {
//   return await new EncryptJWT(payload)
//     .setProtectedHeader({ alg: "dir", enc: "A256GCM" })
//     .setIssuedAt()
//     .setExpirationTime("24h")
//     .encrypt(secret);
// };

// exports.verifyToken = async (token) => {
//   const { payload } = await jwtDecrypt(token, secret);
//   return payload;
// };




// const { JWE } = require("jose");

// // 32 bytes = 256 bits
// const secretKey = Buffer.from("12345678901234567890123456789012"); 

// exports.generateToken = (payload) => {
//   return JWE.encrypt(JSON.stringify(payload), secretKey, { alg: "dir", enc: "A256GCM" });
// };

// exports.verifyToken = (token) => {
//   const decrypted = JWE.decrypt(token, secretKey);
//   return JSON.parse(decrypted.toString());
// };



// // src/config/jwe.js
// const { CompactEncrypt, compactDecrypt, importJWK } = require("jose");

// // Use a 256-bit secret key (32 bytes) from .env
// const secret = process.env.JWE_SECRET || "12345678901234567890123456789012";

// // Convert secret to JWK format
// const key = importJWK(
//   {
//     kty: "oct",
//     k: Buffer.from(secret).toString("base64url")
//   },
//   "A256GCM"
// );

// // Generate JWE token
// exports.generateToken = async (payload) => {
//   const encoder = new TextEncoder();
//   const jweKey = await key;
//   const jwe = await new CompactEncrypt(encoder.encode(JSON.stringify(payload)))
//     .setProtectedHeader({ alg: "dir", enc: "A256GCM" })
//     .encrypt(jweKey);

//   return jwe;
// };

// // Decrypt JWE token
// exports.verifyToken = async (token) => {
//   const jweKey = await key;
//   const { plaintext } = await compactDecrypt(token, jweKey);
//   return JSON.parse(new TextDecoder().decode(plaintext));
// };





const { CompactEncrypt, compactDecrypt, importJWK } = require("jose");

const rawSecret =
  process.env.JWE_SECRET || "12345678901234567890123456789012";

// FORCE 32 BYTES
const secret = Buffer.from(rawSecret.padEnd(32, "0")).slice(0, 32);

const keyPromise = importJWK(
  {
    kty: "oct",
    k: secret.toString("base64url"),
  },
  "A256GCM"
);

// Generate JWE Token
exports.generateToken = async (payload) => {
  const key = await keyPromise;

  return await new CompactEncrypt(
    new TextEncoder().encode(JSON.stringify(payload))
  )
    .setProtectedHeader({ alg: "dir", enc: "A256GCM" })
    .encrypt(key);
};

// Verify JWE Token
exports.verifyToken = async (token) => {
  const key = await keyPromise;
  const { plaintext } = await compactDecrypt(token, key);
  return JSON.parse(new TextDecoder().decode(plaintext));
};
