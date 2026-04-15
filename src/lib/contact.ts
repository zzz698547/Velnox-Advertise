export type ContactPayload = {
  name: string;
  company: string;
  contactMethod: string;
  lineId: string;
  email: string;
  projectType: string;
  budget: string;
  launchTime: string;
  message: string;
};

function escapeHtml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function buildTelegramMessage(payload: ContactPayload) {
  return [
    '<b>Velnox 新詢價</b>',
    '',
    `<b>姓名：</b>${escapeHtml(payload.name)}`,
    `<b>公司 / 品牌：</b>${escapeHtml(payload.company)}`,
    `<b>聯絡方式：</b>${escapeHtml(payload.contactMethod)}`,
    `<b>LINE ID：</b>${escapeHtml(payload.lineId || '-')}`,
    `<b>Email：</b>${escapeHtml(payload.email)}`,
    `<b>需求類型：</b>${escapeHtml(payload.projectType)}`,
    `<b>預算區間：</b>${escapeHtml(payload.budget)}`,
    `<b>預計上線時間：</b>${escapeHtml(payload.launchTime)}`,
    '',
    '<b>需求說明：</b>',
    escapeHtml(payload.message),
  ].join('\n');
}

async function sendTelegram(payload: ContactPayload) {
  const token = import.meta.env.VITE_TELEGRAM_BOT_TOKEN as string | undefined;
  const chatId = import.meta.env.VITE_TELEGRAM_CHAT_ID as string | undefined;

  if (!token || !chatId) {
    throw new Error('Telegram 設定尚未完成，請先設定 TG Bot Token 與 Chat ID。');
  }

  const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      chat_id: chatId,
      text: buildTelegramMessage(payload),
      parse_mode: 'HTML',
      disable_web_page_preview: true,
    }),
  });

  if (!response.ok) {
    throw new Error('Telegram 通知發送失敗，請稍後再試。');
  }
}

export async function sendContact(payload: ContactPayload) {
  const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined;

  if (endpoint) {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ...payload,
        source: 'velnox-advertise',
      }),
    });

    if (!response.ok) {
      throw new Error('送出失敗，請稍後再試。');
    }

    return;
  }

  try {
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ...payload,
        source: 'velnox-advertise',
      }),
    });

    if (response.ok) {
      return;
    }
  } catch {
    // Fallback to direct Telegram send in local dev.
  }

  await sendTelegram(payload);
}
