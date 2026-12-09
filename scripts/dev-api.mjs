import http from 'http';
import { URL } from 'url';
import dotenv from 'dotenv';
import { handleCreateOrder } from '../lib/create-order-handler.js';
import { handleOrderStatus } from '../lib/order-status-handler.js';
import { handleMidtransWebhook } from '../lib/webhook-handler.js';

dotenv.config({ path: '.env.local' });
dotenv.config();

const PORT = Number(process.env.API_PORT) || 3001;

function readBody(req) {
  return new Promise((resolve, reject) => {
    let data = '';
    req.on('data', (c) => {
      data += c;
    });
    req.on('end', () => {
      try {
        resolve(data ? JSON.parse(data) : {});
      } catch (e) {
        reject(e);
      }
    });
    req.on('error', reject);
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || '/', `http://localhost:${PORT}`);
  const path = url.pathname;

  const wrap = {
    method: req.method,
    headers: req.headers,
    on: req.on.bind(req),
    body: null,
  };

  if (req.method === 'POST') {
    try {
      wrap.body = await readBody(req);
    } catch {
      res.writeHead(400);
      res.end('Invalid JSON');
      return;
    }
  }

  try {
    if (path === '/api/create-order') {
      await handleCreateOrder(wrap, res);
      return;
    }
    if (path === '/api/midtrans-webhook') {
      await handleMidtransWebhook(wrap, res);
      return;
    }
    const statusMatch = path.match(/^\/api\/order-status\/([^/]+)$/);
    if (statusMatch) {
      await handleOrderStatus(wrap, res, decodeURIComponent(statusMatch[1]));
      return;
    }
    res.writeHead(404);
    res.end('Not found');
  } catch (err) {
    console.error(err);
    res.writeHead(500);
    res.end('Server error');
  }
});

server.listen(PORT, () => {
  console.log(`Local API mirror on http://localhost:${PORT}`);
});