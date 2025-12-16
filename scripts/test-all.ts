import process from "process";

import { analyze } from "../packages/cli/src/commands/analyze";
import { instant } from "../packages/cli/src/commands/instant";
import { prompt } from "../packages/cli/src/commands/prompt";

async function run() {
  console.log("======================================");
  console.log("PAKKA TEST SUITE — START");
  console.log("======================================\n");

  try {
    console.log(">>> STEP 1: pakka analyze\n");
    await analyze();
    console.log("\n✔ pakka analyze OK\n");

    console.log("======================================\n");

    console.log(">>> STEP 2: pakka instant\n");
    instant();
    console.log("\n✔ pakka instant OK\n");

    console.log("======================================\n");

    console.log(">>> STEP 3: pakka prompt\n");
    prompt("Fix login bug where session expires early");
    console.log("\n✔ pakka prompt OK\n");

    console.log("======================================");
    console.log("PAKKA TEST SUITE — ALL PASSED");
    console.log("======================================");
  } catch (err) {
    console.error("======================================");
    console.error("PAKKA TEST SUITE — FAILED");
    console.error("======================================");
    console.error(err);
    process.exit(1);
  }
}

run();
