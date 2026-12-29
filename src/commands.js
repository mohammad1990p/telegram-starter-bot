
import { InlineKeyboard } from "grammy";

export function registerCommands(bot) {

  const mainMenu = () =>
    new InlineKeyboard()
      .text("🛒 خرید اشتراک", "buy")
      .text("💎 تعرفه‌ها", "plans")
      .row()
      .text("👤 حساب کاربری", "account")
      .text("🎧 پشتیبانی", "support");

  const welcome =
    "👑 به youshere VPN خوش آمدید!\n\n" +
    "💙 سرویس موردنظر خود را از منوی زیر انتخاب کنید.";

  bot.command("start", async (ctx) => {
    await ctx.reply(welcome, {
      reply_markup: mainMenu()
    });
  });

  bot.callbackQuery("buy", async (ctx) => {
    await ctx.answerCallbackQuery();
    await ctx.reply(
      "🛒 بخش خرید اشتراک\n\n" +
      "این بخش در حال آماده‌سازی است."
    );
  });

  bot.callbackQuery("plans", async (ctx) => {
    await ctx.answerCallbackQuery();
    await ctx.reply(
      "💎 تعرفه‌های youshere VPN\n\n" +
      "تعرفه‌ها به‌زودی اعلام می‌شوند."
    );
  });

  bot.callbackQuery("account", async (ctx) => {
    await ctx.answerCallbackQuery();
    await ctx.reply(
      "👤 حساب کاربری شما\n\n" +
      `شناسه تلگرام: ${ctx.from.id}\n` +
      "وضعیت اشتراک: هنوز اشتراکی ثبت نشده است."
    );
  });

  bot.callbackQuery("support", async (ctx) => {
    await ctx.answerCallbackQuery();
    await ctx.reply(
      "🎧 پشتیبانی youshere VPN\n\n" +
      "برای دریافت راهنمایی با پشتیبانی تماس بگیرید."
    );
  });

  bot.command("help", async (ctx) => {
    await ctx.reply(welcome, {
      reply_markup: mainMenu()
    });
  });

}
