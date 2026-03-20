'use strict';

/* ==========================================================
   ILLUSTRATOR ACADEMY — Daily Notification Cron
   Vercel Cron  →  GET /api/notify  (runs 9 AM UTC daily)
   ========================================================== */

const { Telegraf, Markup } = require('telegraf');

const BOT_TOKEN   = process.env.BOT_TOKEN;
const SITE_URL    = (process.env.SITE_URL || 'https://illustrator-academy.vercel.app').replace(/\/$/, '');
const CRON_SECRET = process.env.CRON_SECRET;

/* ── Daily Illustrator tips ──────────────────────────── */
const TIPS = [
  'Press *Cmd+Z* (Mac) / *Ctrl+Z* (Win) to undo — Illustrator keeps up to *200 steps*! 🔄',
  'Hold *Shift* while drawing to lock shapes to perfect circles, squares, or *45° angles*.',
  'Double-click any group to enter *Isolation Mode* — edit only that group without disturbing anything else.',
  'Use *Cmd+D* to *repeat the last transform* — perfect for creating evenly spaced copies in seconds.',
  'Press *F* to toggle focus between Fill and Stroke in the toolbar — no mouse required.',
  'The *Align to Artboard* option in the Align panel centers objects on the artboard with one click.',
  '*Live Paint* lets you fill intersecting path regions like a real paint bucket — try it on complex shapes!',
  'Name your layers! A layer called *"Logo Mark"* will save you hours compared to *"Layer 1"*.',
  'Press *Cmd+Shift+O* to convert selected text to *outlines* — essential before exporting logos.',
  'Hold *Alt* when using Pathfinder to get a *compound shape* instead of permanently merging paths.',
  'Use *Cmd+7* to instantly create a *Clipping Mask* from the top selected object.',
  'The *Eyedropper Tool (I)* samples and applies both fill *and* stroke from any object in one click.',
  'Hold *Space* while drawing a shape to *move it mid-draw* without cancelling — super handy!',
  '*Cmd+Shift+[* sends an object to the very back; *Cmd+Shift+]* brings it to the very front.',
  'Use *Object > Expand Appearance* to turn effects like Drop Shadow into editable vector paths.',
];

/* ── Cron handler ─────────────────────────────────────── */
module.exports = async (req, res) => {
  // Verify request is from Vercel Cron (or your own trigger)
  if (req.headers.authorization !== `Bearer ${CRON_SECRET}`) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  if (!BOT_TOKEN) {
    return res.status(500).json({ error: 'BOT_TOKEN not configured' });
  }

  try {
    const { kv } = require('@vercel/kv');
    const bot = new Telegraf(BOT_TOKEN);

    const subscribers = await kv.smembers('subscribers') || [];
    if (!subscribers.length) {
      return res.status(200).json({ sent: 0, message: 'No subscribers yet' });
    }

    // Pick a random tip (different day = different tip)
    const dayIndex = Math.floor(Date.now() / 86_400_000) % TIPS.length;
    const tip      = TIPS[dayIndex];

    const message =
      `🎨 *Daily Illustrator Tip*\n\n${tip}\n\n` +
      `Keep building — even 10 minutes a day adds up! 💪`;

    let sent = 0, failed = 0;

    for (const chatId of subscribers) {
      try {
        await bot.telegram.sendMessage(chatId, message, {
          parse_mode: 'Markdown',
          ...Markup.inlineKeyboard([
            [Markup.button.webApp('📚 Continue Learning', SITE_URL)],
          ]),
        });
        sent++;
        // Small delay to stay within Telegram rate limits
        await new Promise(r => setTimeout(r, 50));
      } catch (err) {
        // Bot was blocked or chat no longer exists — clean up
        if (err.code === 403 || err.code === 400) {
          await kv.srem('subscribers', chatId).catch(() => {});
        }
        failed++;
      }
    }

    return res.status(200).json({ sent, failed, total: subscribers.length });
  } catch (err) {
    console.error('Notify cron error:', err);
    return res.status(500).json({ error: err.message });
  }
};
