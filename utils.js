const crypto = require("crypto");

const TOKEN = "interview_token_123";
const BASE_URL = "http://localhost:3000";

function generateSignature(url, timestamp) {
  return crypto
    .createHash("md5")
    .update(url + TOKEN + timestamp)
    .digest("hex");
}

function generateSerialNumbers() {
  const list = [];
  for (let i = 0; i < 500; i++) {
    list.push(`SN-${String(i).padStart(3, "0")}`);
  }
  return list;
}

module.exports = {
  generateSignature,
  generateSerialNumbers,
  BASE_URL,
};
