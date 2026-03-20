'use strict';

/* ==========================================================
   ILLUSTRATOR ACADEMY — Telegram Bot
   Vercel Serverless Function  →  POST /api/webhook
   ========================================================== */

const { Telegraf, Markup } = require('telegraf');

const BOT_TOKEN = process.env.BOT_TOKEN;
const SITE_URL  = (process.env.SITE_URL || 'https://illustrator-academy.vercel.app').replace(/\/$/, '');

if (!BOT_TOKEN) throw new Error('BOT_TOKEN environment variable is required');

const bot = new Telegraf(BOT_TOKEN);

/* ── Course catalogue ─────────────────────────────────── */
const COURSES = [
  { id: 1,  emoji: '🖥️',  title: 'Workspace & Artboard Essentials',    level: 'Beginner',     lessons: 8,  duration: '45 min', url: `${SITE_URL}/course-01.html` },
  { id: 2,  emoji: '✏️',  title: 'Shapes, Lines & Basic Paths',         level: 'Beginner',     lessons: 10, duration: '55 min', url: `${SITE_URL}/course-02.html` },
  { id: 3,  emoji: '🎨',  title: 'Color, Gradients & Swatches',         level: 'Beginner',     lessons: 12, duration: '1.2 hr', url: `${SITE_URL}/course-03.html` },
  { id: 4,  emoji: '🖊️',  title: 'Pen Tool Mastery',                    level: 'Intermediate', lessons: 15, duration: '1.5 hr', url: `${SITE_URL}/course-04.html` },
  { id: 5,  emoji: '🔤',  title: 'Typography & Text Effects',            level: 'Intermediate', lessons: 11, duration: '1.1 hr', url: `${SITE_URL}/course-05.html` },
  { id: 6,  emoji: '📑',  title: 'Layers, Groups & Workflow',            level: 'Intermediate', lessons: 9,  duration: '50 min', url: `${SITE_URL}/course-06.html` },
  { id: 7,  emoji: '🌈',  title: 'Gradient Mesh & Realism',              level: 'Intermediate', lessons: 13, duration: '1.3 hr', url: `${SITE_URL}/course-07.html` },
  { id: 8,  emoji: '🏷️',  title: 'Logo Design from Scratch',             level: 'Advanced',     lessons: 20, duration: '2.5 hr', url: `${SITE_URL}/course-08.html` },
  { id: 9,  emoji: '🎯',  title: 'Icon Design & UI Assets',              level: 'Advanced',     lessons: 18, duration: '2 hr',   url: `${SITE_URL}/course-09.html` },
  { id: 10, emoji: '🔷',  title: 'Pattern Design & Repeating Art',       level: 'Advanced',     lessons: 14, duration: '1.4 hr', url: `${SITE_URL}/course-10.html` },
  { id: 11, emoji: '🖨️',  title: 'Print Design & Production',            level: 'Advanced',     lessons: 16, duration: '1.8 hr', url: `${SITE_URL}/course-11.html` },
  { id: 12, emoji: '🎭',  title: 'Advanced Illustration Techniques',     level: 'Advanced',     lessons: 22, duration: '3 hr',   url: `${SITE_URL}/course-12.html` },
];

const LEVEL_BADGE = { Beginner: '🟢', Intermediate: '🟡', Advanced: '🔴' };
const PER_PAGE    = 4;

/* ── /start ───────────────────────────────────────────── */
bot.start(async (ctx) => {
  const name = ctx.from?.first_name || 'there';
  await ctx.reply(
    `👋 Hey *${name}!* Welcome to *Illustrator Academy*\n\n` +
    `Master Adobe Illustrator from beginner to advanced — completely free.\n\n` +
    `📚 *12 courses*  ·  150+ lessons  ·  All skill levels\n` +
    `🎥 Real YouTube lessons, curated & organized\n\n` +
    `*Commands:*\n` +
    `/courses — Browse all 12 courses\n` +
    `/remind — Toggle daily lesson reminders\n` +
    `/help — Show this menu`,
    {
      parse_mode: 'Markdown',
      ...Markup.inlineKeyboard([
        [Markup.button.webApp('🚀 Open Illustrator Academy', SITE_URL)],
        [Markup.button.callback('📋 Browse All Courses', 'page_1')],
      ]),
    }
  );
});

/* ── /help ────────────────────────────────────────────── */
bot.help(async (ctx) => {
  await ctx.reply(
    `*Illustrator Academy Bot*\n\n` +
    `/start — Welcome screen + open the academy\n` +
    `/courses — Browse all 12 courses\n` +
    `/remind — Toggle daily reminders (9 AM UTC)\n` +
    `/help — Show this menu`,
    {
      parse_mode: 'Markdown',
      ...Markup.inlineKeyboard([
        [Markup.button.webApp('📚 Open Academy', SITE_URL)],
      ]),
    }
  );
});

/* ── /courses + pagination ────────────────────────────── */
bot.command('courses', (ctx) => renderCourses(ctx, 1, false));

bot.action(/^page_(\d+)$/, async (ctx) => {
  const page = parseInt(ctx.match[1], 10);
  await renderCourses(ctx, page, true);
  await ctx.answerCbQuery();
});

async function renderCourses(ctx, page, edit) {
  const totalPages = Math.ceil(COURSES.length / PER_PAGE);
  const slice      = COURSES.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  let text = `📚 *Courses — Page ${page} of ${totalPages}*\n\n`;
  slice.forEach(c => {
    text += `${c.emoji} *${c.title}*\n`;
    text += `${LEVEL_BADGE[c.level]} ${c.level}  ·  ${c.lessons} lessons  ·  ${c.duration}\n\n`;
  });

  // One button per course
  const rows = slice.map(c => [Markup.button.url(`${c.emoji} ${c.title}`, c.url)]);

  // Prev / Next navigation
  const nav = [];
  if (page > 1)          nav.push(Markup.button.callback('← Back',  `page_${page - 1}`));
  if (page < totalPages) nav.push(Markup.button.callback('Next →',  `page_${page + 1}`));
  if (nav.length) rows.push(nav);

  // Open full academy button
  rows.push([Markup.button.webApp('🚀 Open Full Academy', SITE_URL)]);

  const opts = { parse_mode: 'Markdown', ...Markup.inlineKeyboard(rows) };

  if (edit) {
    await ctx.editMessageText(text, opts).catch(() => {});
  } else {
    await ctx.reply(text, opts);
  }
}

/* ── /remind ──────────────────────────────────────────── */
bot.command('remind', async (ctx) => {
  const chatId = String(ctx.chat.id);
  try {
    const { kv } = require('@vercel/kv');
    const isSub  = await kv.sismember('subscribers', chatId);

    if (isSub) {
      await kv.srem('subscribers', chatId);
      await ctx.reply(
        '🔕 *Daily reminders turned off.*\n\nCome back whenever you\'re ready! Re-enable anytime with /remind.',
        { parse_mode: 'Markdown' }
      );
    } else {
      await kv.sadd('subscribers', chatId);
      await ctx.reply(
        '🔔 *Daily reminders are on!*\n\nI\'ll send you a tip + lesson nudge every day at *9:00 AM UTC* to keep your Illustrator skills growing. 🎨',
        {
          parse_mode: 'Markdown',
          ...Markup.inlineKeyboard([
            [Markup.button.webApp('📚 Start a Lesson Now', SITE_URL)],
          ]),
        }
      );
    }
  } catch (err) {
    console.error('KV error:', err.message);
    await ctx.reply(
      '⚠️ *Reminders require Vercel KV.*\n\nAdd a KV database to your Vercel project to enable this feature.',
      { parse_mode: 'Markdown' }
    );
  }
});

/* ── Unknown messages ─────────────────────────────────── */
bot.on('message', async (ctx) => {
  await ctx.reply(
    `Not sure what you mean — try /help to see available commands, or tap below to open the academy! 👇`,
    {
      ...Markup.inlineKeyboard([
        [Markup.button.webApp('📚 Open Illustrator Academy', SITE_URL)],
      ]),
    }
  );
});

/* ── Vercel serverless export ─────────────────────────── */
module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    return res.status(200).json({ status: 'Illustrator Academy Bot is alive 🚀' });
  }
  try {
    await bot.handleUpdate(req.body);
    res.status(200).json({ ok: true });
  } catch (err) {
    console.error('Bot error:', err);
    res.status(500).json({ error: err.message });
  }
};
