import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.join(__dirname, 'dist');
const port = Number(process.env.PORT || 10000);

const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
};

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  });
  res.end(JSON.stringify(payload));
}

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

async function readJsonBody(req) {
  const chunks = [];
  let total = 0;

  for await (const chunk of req) {
    total += chunk.length;
    if (total > 1_000_000) {
      throw new Error('Request body too large.');
    }
    chunks.push(chunk);
  }

  const raw = Buffer.concat(chunks).toString('utf8');
  return raw ? JSON.parse(raw) : {};
}

function buildTelegramMessage(payload) {
  return [
    '<b>Velnox 新詢價</b>',
    '',
    `<b>姓名：</b>${escapeHtml(payload.name || '-')}`,
    `<b>公司 / 品牌：</b>${escapeHtml(payload.company || '-')}`,
    `<b>聯絡方式：</b>${escapeHtml(payload.contactMethod || '-')}`,
    `<b>LINE ID：</b>${escapeHtml(payload.lineId || '-')}`,
    `<b>Email：</b>${escapeHtml(payload.email || '-')}`,
    `<b>需求類型：</b>${escapeHtml(payload.projectType || '-')}`,
    `<b>預算區間：</b>${escapeHtml(payload.budget || '-')}`,
    `<b>預計上線時間：</b>${escapeHtml(payload.launchTime || '-')}`,
    '',
    '<b>需求說明：</b>',
    escapeHtml(payload.message || '-'),
  ].join('\n');
}

async function sendTelegram(payload) {
  const token = process.env.TELEGRAM_BOT_TOKEN || process.env.VITE_TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID || process.env.VITE_TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    throw new Error('Telegram env is not configured.');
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
    throw new Error('Telegram notification failed.');
  }
}

async function handleContact(req, res) {
  if (req.method !== 'POST') {
    res.writeHead(405, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ error: 'Method not allowed' }));
    return;
  }

  try {
    const body = await readJsonBody(req);
    const required = ['name', 'company', 'contactMethod', 'email', 'projectType', 'budget', 'launchTime', 'message'];
    const missing = required.filter((key) => !body?.[key]);

    if (missing.length) {
      sendJson(res, 400, { error: `Missing fields: ${missing.join(', ')}` });
      return;
    }

    await sendTelegram(body);
    sendJson(res, 200, { ok: true });
  } catch (error) {
    sendJson(res, 500, {
      error: error instanceof Error ? error.message : 'Internal server error',
    });
  }
}

async function serveStatic(req, res, pathname) {
  const safePath = pathname === '/' ? '/index.html' : pathname;
  const filePath = path.join(distDir, safePath);
  const normalized = path.normalize(filePath);

  if (!normalized.startsWith(distDir)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  try {
    let targetPath = normalized;
    let stats = await stat(targetPath).catch(() => null);

    if (!stats || stats.isDirectory()) {
      targetPath = path.join(distDir, 'index.html');
      stats = await stat(targetPath);
    }

    const ext = path.extname(targetPath);
    const contentType = mimeTypes[ext] || 'application/octet-stream';
    const content = await readFile(targetPath);

    res.writeHead(200, {
      'Content-Type': contentType,
      'Content-Length': content.length,
      'Cache-Control': ext === '.html' ? 'no-cache' : 'public, max-age=31536000, immutable',
    });
    if (req.method === 'HEAD') {
      res.end();
      return;
    }
    res.end(content);
  } catch {
    const indexPath = path.join(distDir, 'index.html');
    const content = await readFile(indexPath);
    res.writeHead(200, {
      'Content-Type': 'text/html; charset=utf-8',
      'Content-Length': content.length,
      'Cache-Control': 'no-cache',
    });
    if (req.method === 'HEAD') {
      res.end();
      return;
    }
    res.end(content);
  }
}

const server = createServer(async (req, res) => {
  const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);

  if (url.pathname === '/api/contact') {
    await handleContact(req, res);
    return;
  }

  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Method Not Allowed');
    return;
  }

  await serveStatic(req, res, url.pathname);
});

server.listen(port, () => {
  console.log(`Velnox server running on port ${port}`);
});
