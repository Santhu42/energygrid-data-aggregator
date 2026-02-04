const axios = require("axios");
const rateLimit = require("./rateLimiter");
const { generateSignature, BASE_URL } = require("./utils");

const URL_PATH = "/device/real/query";

async function fetchBatch(snBatch, retryCount = 3) {
  const fullUrl = BASE_URL + URL_PATH;

  try {
    // ✅ Always generate fresh timestamp
    const timestamp = Date.now().toString();

    // ✅ Always generate fresh signature
    const signature = generateSignature(URL_PATH, timestamp);

    const response = await axios.post(
      fullUrl,
      { sn_list: snBatch },
      {
        headers: {
          timestamp,
          signature,
        },
      }
    );

    return response.data.data;
  } catch (error) {
    console.log("Error:", error.response?.status);

    if (retryCount > 0) {
      console.log("Retrying batch...", snBatch[0]);

      // ✅ Wait before retry
      await rateLimit();

      return fetchBatch(snBatch, retryCount - 1);
    }

    console.log("Failed batch:", snBatch);
    return [];
  }
}

module.exports = fetchBatch;
