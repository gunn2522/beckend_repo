// process.env["DEBUG"] = "telegraf:*";
// console.log("🟡 Script execution started");

// import { Telegraf, Context, Markup } from "telegraf";
// import { Agent as HttpsAgent } from "https";

// // ✅ Initialize bot with proper typing
// const bot = new Telegraf<Context>(
//   "7831841072:AAE0XoEZrwqhBfRyNrQ3WtN6qAM3iG-kFVo"
// );

// // ✅ Force IPv4 polling to avoid MacOS/VPN hanging issues
// bot.telegram.options.agent = new HttpsAgent({ family: 4 });

// console.log("🧪 Bot init success");

// const introText = `
// *📖 Welcome to Invincible Read – Learn. Earn. Level Up.*

// Invincible Read is your gateway to a rewarding reading experience on Telegram. Connect your wallet and start exploring books, quizzes, and daily tasks that earn you real points and rewards.

// *What can this bot do?*

// 📚 Access a library of curated books across genres  
// 📖 Read by chapter or explore through bookmarks and dark mode  
// 🧠 Take quizzes based on your interests and earn points  
// 🎁 Use the daily spin to unlock rewards  
// ✅ Complete simple tasks and climb the leaderboard  
// 👛 Track your wallet, points, and progress in your account panel  

// All users can connect their wallet to claim rewards and participate fully in the experience.  
// 🚀 *Early access users get exclusive bonuses. Start now and be part of the reading revolution!*
// `;

// bot.start((ctx: Context) => {
//   console.log("⚡ /start received from", ctx.from?.username || ctx.from?.id);

//   ctx.reply(introText, {
//     parse_mode: "Markdown",
//     ...Markup.inlineKeyboard([
//       [Markup.button.webApp("📚 Play Now", "https://3.110.133.215/")],
//       [
//         Markup.button.url("🌐 Website", "https://invincibleread.com"),
//         Markup.button.url("🐦 X", "https://x.com/invincible_read"),
//       ],
//       [
//         Markup.button.url("📢 Telegram", "https://t.me/invincible_read"),
//         Markup.button.url(
//           "🎮 Discord",
//           "https://discord.com/invite/jGtrk7TejJ"
//         ),
//       ],
//     ]),
//   });
// });

// bot
//   .launch({
//     dropPendingUpdates: true,
//     allowedUpdates: ["message"],
//   })
//   .then(() => {
//     console.log("✅ ReadThis bot is live!");
//   })
//   .catch((err: unknown) => {
//     console.error("❌ Bot failed to launch:", err);
//   });

process.env["DEBUG"] = "telegraf:*";
console.log("🟡 Script execution started");

import { Telegraf, Context, Markup } from "telegraf";
import { Agent as HttpsAgent } from "https";
import dotenv from "dotenv";

// ✅ Load environment variables
dotenv.config();

const token = process.env.TELEGRAM_BOT_TOKEN;
if (!token) {
  throw new Error("❌ TELEGRAM_BOT_TOKEN is not set in .env file");
}

// ✅ Initialize bot with proper typing
const bot = new Telegraf<Context>(token);

// ✅ Force IPv4 polling to avoid MacOS/VPN hanging issues
bot.telegram.options.agent = new HttpsAgent({ family: 4 });

console.log("🧪 Bot init success");

const introText = `
*📖 Welcome to Invincible Read – Learn. Earn. Level Up.*

Invincible Read is your gateway to a rewarding reading experience on Telegram. Connect your wallet and start exploring books, quizzes, and daily tasks that earn you real points and rewards.

*What can this bot do?*

📚 Access a library of curated books across genres  
📖 Read by chapter or explore through bookmarks and dark mode  
🧠 Take quizzes based on your interests and earn points  
🎁 Use the daily spin to unlock rewards  
✅ Complete simple tasks and climb the leaderboard  
👛 Track your wallet, points, and progress in your account panel  

All users can connect their wallet to claim rewards and participate fully in the experience.  
🚀 *Early access users get exclusive bonuses. Start now and be part of the reading revolution!*
`;

bot.start((ctx: Context) => {
  console.log("⚡ /start received from", ctx.from?.username || ctx.from?.id);

  ctx.reply(introText, {
    parse_mode: "Markdown",
    ...Markup.inlineKeyboard([
      [Markup.button.webApp("📚 Play Now", "https://3.110.133.215/")],
      [
        Markup.button.url("🌐 Website", "https://invincibleread.com"),
        Markup.button.url("🐦 X", "https://x.com/invincible_read"),
      ],
      [
        Markup.button.url("📢 Telegram", "https://t.me/invincible_read"),
        Markup.button.url(
          "🎮 Discord",
          "https://discord.com/invite/jGtrk7TejJ"
        ),
      ],
    ]),
  });
});

bot
  .launch({
    dropPendingUpdates: true,
    allowedUpdates: ["message"],
  })
  .then(() => {
    console.log("✅ ReadThis bot is live!");
  })
  .catch((err: unknown) => {
    console.error("❌ Bot failed to launch:", err);
  });

// ✅ Graceful stop on process kill
process.once("SIGINT", () => bot.stop("SIGINT"));
process.once("SIGTERM", () => bot.stop("SIGTERM"));
