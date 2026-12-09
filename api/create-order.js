import { handleCreateOrder } from '../lib/create-order-handler.js';

export default function handler(req, res) {
  return handleCreateOrder(req, res);
}