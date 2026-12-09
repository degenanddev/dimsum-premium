import { validateAndPriceCart } from './pricing.js';
import { createCoreApi } from './midtrans-client.js';
import { chargeWithNotificationOverride } from './midtrans-charge.js';
import { validateBookingDate } from './booking-dates.js';
import { resolveMidtransWebhookUrl } from './request-url.js';
import { normalizeIndonesianPhone } from '../src/lib/phone.js';
import { TIME_SLOTS } from '../src/config/booking.js';

function json(res, status, body) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(body));
}

function generateOrderId() {
  const t = Date.now().toString(36).toUpperCase();
  const r = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `DSP-${t}-${r}`;
}

export async function handleCreateOrder(req, res) {
  if (req.method !== 'POST') {
    return json(res, 405, { error: 'Method not allowed' });
  }

  let body = req.body;
  if (!body && req.on) {
    body = await new Promise((resolve, reject) => {
      let data = '';
      req.on('data', (chunk) => {
        data += chunk;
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

  const {
    cart,
    customerName,
    customerPhone,
    fulfillment,
    address,
    bookingDate,
    timeSlotId,
    notes,
  } = body || {};

  if (!customerName || String(customerName).trim().length < 2) {
    return json(res, 400, { error: 'Nama pelanggan wajib diisi' });
  }

  const phone = normalizeIndonesianPhone(customerPhone);
  if (!phone) {
    return json(res, 400, { error: 'Nomor WhatsApp tidak valid (gunakan 08… atau +62…)' });
  }

  if (fulfillment !== 'pickup' && fulfillment !== 'delivery') {
    return json(res, 400, { error: 'Pilih pengambilan atau antar' });
  }

  if (fulfillment === 'delivery' && (!address || String(address).trim().length < 5)) {
    return json(res, 400, { error: 'Alamat antar wajib diisi' });
  }

  const bookingDateCheck = validateBookingDate(bookingDate);
  if (!bookingDateCheck.ok) {
    return json(res, 400, { error: bookingDateCheck.error });
  }

  const slot = TIME_SLOTS.find((s) => s.id === timeSlotId);
  if (!slot) {
    return json(res, 400, { error: 'Slot waktu tidak valid' });
  }

  // TODO: Enforce MAX_BOXES_PER_SLOT per date+slot (requires persistent storage).

  const priced = validateAndPriceCart(cart, {
    includeDelivery: fulfillment === 'delivery',
  });
  if (!priced.ok) {
    return json(res, 400, { error: priced.error });
  }

  if (!process.env.MIDTRANS_SERVER_KEY) {
    return json(res, 500, { error: 'Konfigurasi pembayaran belum lengkap' });
  }

  const orderId = generateOrderId();
  const core = createCoreApi();

  const parameter = {
    payment_type: 'qris',
    transaction_details: {
      order_id: orderId,
      gross_amount: priced.grossAmount,
    },
    item_details: priced.itemDetails,
    customer_details: {
      first_name: String(customerName).trim().slice(0, 50),
      phone,
    },
    qris: {
      acquirer: 'gopay',
    },
    custom_field1: bookingDate,
    custom_field2: `${timeSlotId}|${slot.label}`,
    custom_field3: fulfillment === 'delivery' ? `delivery|${String(address).trim().slice(0, 180)}` : 'pickup',
  };

  if (notes && String(notes).trim()) {
    parameter.custom_field3 += `|notes:${String(notes).trim().slice(0, 100)}`;
  }

  const webhookOverrideUrl = resolveMidtransWebhookUrl(req);

  try {
    const charge = await chargeWithNotificationOverride(core, parameter, webhookOverrideUrl);
    const actions = charge.actions || [];
    const qrAction = actions.find((a) => a.name === 'generate-qr-code' || a.url);
    const qrImageUrl = qrAction?.url || charge.qr_url || null;
    const qrString = charge.qr_string || null;
    const expiryTime = charge.expiry_time || charge.transaction_time;

    return json(res, 200, {
      order_id: orderId,
      gross_amount: priced.grossAmount,
      subtotal: priced.subtotal,
      delivery_fee: priced.deliveryFee,
      qr_image_url: qrImageUrl,
      qr_string: qrString,
      expiry_time: expiryTime,
      item_details: priced.itemDetails,
      booking: {
        date: bookingDate,
        slot: slot.label,
        slotId: timeSlotId,
        fulfillment,
        address: fulfillment === 'delivery' ? String(address).trim() : null,
        customerName: String(customerName).trim(),
        customerPhone: phone,
        notes: notes ? String(notes).trim() : '',
      },
    });
  } catch (err) {
    console.error(
      JSON.stringify({
        event: 'create_order_failed',
        order_id: orderId,
        message: err.message,
      }),
    );
    return json(res, 502, { error: 'Gagal membuat pembayaran. Coba lagi sebentar.' });
  }
}