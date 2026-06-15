import { getPrice } from "../services/scraper.js";

async function runAutomation() {
  await getPrice();
}

export { runAutomation };
