import * as cheerio from "cheerio";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { sendNotification } from "./notification.js";

let file = "/data/price.json";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
console.log("directory path is: ", __dirname);
const filePath = path.join(__dirname, "..", file);
console.log("file path is :", filePath);

async function getPrice() {
    try {
        const url =
            "https://books.toscrape.com/catalogue/a-light-in-the-attic_1000/index.html";
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`HTTP error! Status ${response}`);
        }

        const html = await response.text();

        const $ = cheerio.load(html);

        const price = $(".price_color").text();
        const currentPrice = Number(price.replace(/[^0-9.-]+/g, ""));
        const name = $("h1").text();

        const productInfo = {
            name: name,
            price: currentPrice,
            date: new Date().toISOString(),
        };

        let data = [];
        if (fs.existsSync(filePath)) {
            const result = fs.readFileSync(filePath, "utf8");
            data = JSON.parse(result);
        }

        data.push(productInfo);

        const strData = JSON.stringify(data);
        fs.writeFileSync(filePath, strData);

        if (data.length > 1) {
            const latest = data[data.length - 1];
            const previous = data[data.length - 2];

            if (latest.price < previous.price) {
                await sendNotification("🚨 Price of the item is droped buy now");
                console.log();
            } else {
                await sendNotification("❌ Price of the item is not droped yet.");
            }
        }
    } catch (error) {
        console.error("something went wrong: ", error);
    }
}

export { getPrice };
