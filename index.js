const fetchBatch = require("./apiClient");
const createBatches = require("./batchManager");
const rateLimit = require("./rateLimiter");
const { generateSerialNumbers } = require("./utils");

async function main() {
  console.log("Starting EnergyGrid Aggregator...");

  const serialNumbers = generateSerialNumbers();
  const batches = createBatches(serialNumbers);

  let allResults = [];

  for (let i = 0; i < batches.length; i++) {
    console.log(`Processing batch ${i + 1}/${batches.length}`);

    const result = await fetchBatch(batches[i]);
    allResults = allResults.concat(result);

    if (i !== batches.length - 1) {
      await rateLimit();
    }
  }

  console.log("Completed fetching data!");
  console.log("Total devices fetched:", allResults.length);

  console.log(JSON.stringify(allResults, null, 2));
}

main();
