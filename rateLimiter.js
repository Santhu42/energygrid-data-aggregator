function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function rateLimit() {
  await delay(1000);
}

module.exports = rateLimit;
