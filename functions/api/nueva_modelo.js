import { cleanText, jsonResponse, verifyFirebaseAdmin } from '../_lib/auth.js';

export async function onRequestPost(context) {
  try {
    const admin = await verifyFirebaseAdmin(context.request);
    if (!admin) return jsonResponse({ ok: false }, 401);

    const { perfil, username, id } = await context.request.json();
    const BOT_TOKEN = context.env.BOT_TOKEN;
    const CANAL_ID = context.env.CANAL_ID;
    if (!BOT_TOKEN || !CANAL_ID || !id) return jsonResponse({ ok: false }, 503);

    const perfilSeguro = cleanText(perfil, 150);
    const usernameSeguro = cleanText(username, 80).replace(/^@/, '');
    const perfilUrl = `https://t.me/GaleriaVerifiedModels_bot/Galeria?startapp=m_${encodeURIComponent(String(id))}`;
    const msg = `🆕 NUEVA MODELO ${perfilSeguro}\n👑 @${usernameSeguro}\n🔗 ${perfilUrl}`;

    const telegram = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: CANAL_ID, text: msg, disable_web_page_preview: true })
    });
    return jsonResponse({ ok: telegram.ok }, telegram.ok ? 200 : 502);
  } catch (e) {
    return jsonResponse({ ok: false }, 400);
  }
}
