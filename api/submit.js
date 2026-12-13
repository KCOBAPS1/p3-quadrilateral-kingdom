// Vercel Serverless Function: /api/submit
// Hides the Google Apps Script endpoint from the frontend and verifies real write status.
const APPS_SCRIPT_URL =
  process.env.GOOGLE_SHEET_WEBAPP_URL ||
  "https://script.google.com/macros/s/AKfycbyvpjnniKlM9ejT3S6gkNyZpNrXeiYc0A6Hlvvy8pjZcOGWZjMWhjR38qekXWOZDEpL/exec";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ ok: false, error: "Method Not Allowed" });
  }

  try {
    const payload = typeof req.body === "string" ? JSON.parse(req.body) : req.body;
    const response = await fetch(APPS_SCRIPT_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload),
      redirect: "follow"
    });

    const text = await response.text();
    let parsed = null;
    try {
      parsed = JSON.parse(text);
    } catch (e) {}

    if (response.ok && parsed && parsed.ok) {
      return res.status(200).json({ ok: true });
    }

    // Detect Google Apps Script permission error (403 / HTML login page)
    if (response.status === 401 || response.status === 403 || text.includes("accounts.google.com") || text.includes("您需要存取權")) {
      return res.status(502).json({
        ok: false,
        error: "Apps Script 權限尚未開放給「所有人」，請老師於 Apps Script 部署設定選擇「所有人」後再試。"
      });
    }

    return res.status(502).json({
      ok: false,
      error: "試算表寫入未確認（HTTP " + response.status + "）"
    });
  } catch (err) {
    return res.status(500).json({ ok: false, error: "伺服器連線失敗：" + String(err) });
  }
}
