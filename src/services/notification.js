import TelegramBot from "node-telegram-bot-api";
import dotenv from "dotenv";

dotenv.config();

const token = process.env.TELEGRAM_BOT_TOKEN;
const chatId = process.env.TELEGRAM_CHAT_ID;

const bot = new TelegramBot(token, { polling: false });

async function sendNotification(message) {
    try {
        await bot.sendMessage(chatId, message, {parse_mode: "HTML"});
        console.log("Notification send succesfully");
    } catch (error) {
        console.error("telegram notification error: ", error);
    }
}


export { sendNotification }