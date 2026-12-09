import { handleOrderStatus } from '../../lib/order-status-handler.js';

export default function handler(req, res) {
  const orderId = req.query?.orderId;
  return handleOrderStatus(req, res, orderId);
}