import { handleMidtransWebhook } from '../lib/webhook-handler.js';

export default function handler(req, res) {
  return handleMidtransWebhook(req, res);
}