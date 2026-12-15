import { cleanText, jsonResponse, verifyTelegramInitData } from '../_lib/auth.js';

export async function onRequestPost(context) {
  try {
    const body = await context.request.json();
    const BOT_TOKEN = context.env.BOT_TOKEN;
    const CANAL_ID = context.env.CANAL_ID;
    if (!BOT_TOKEN || !CANAL_ID) return jsonResponse({ ok: false }, 503);

    const user = await verifyTelegramInitData(body.initData, BOT_TOKEN);
    if (!user) return jsonResponse({ ok: false }, 401);
    if (!['BUENO', 'MALO'].includes(body.tipo)) return jsonResponse({ ok: false }, 400);

    const perfil = cleanText(body.modelo?.perfil, 150) || 'Sin nombre';
    const modeloUsername = cleanText(body.modelo?.username, 80).replace(/^@/, '');
    const total = Number.isSafeInteger(Number(body.total)) ? Math.max(0, Number(body.total)) : 0;
    const username = user.username ? '@' + cleanText(user.username, 80) : 'ID:' + user.id;
    const msg = `${body.tipo === 'BUENO' ? '👍🏻' : '👎🏻'} VOTO ${body.tipo}\n👑 ${perfil} (@${modeloUsername})\n📊 Total: ${total}\n👤 ${username} ID:${user.id}`;

    const telegram = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: CANAL_ID, text: msg })
    });
    return jsonResponse({ ok: telegram.ok }, telegram.ok ? 200 : 502);
  } catch (e) {
    return jsonResponse({ ok: false }, 400);
  }
}
