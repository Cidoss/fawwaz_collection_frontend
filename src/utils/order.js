// Fungsi murni terkait pesanan (mudah diuji di Tugas 12).

import { formatRupiah } from '../data/Catalog';

/** Pesan WhatsApp konfirmasi pesanan, memakai data resmi dari server (nomor & total). */
export function buildOrderWhatsAppMessage(order, storeName) {
  const itemLines = order.items.map(
    (item) =>
      `- ${item.productName} (${item.size}) x${item.quantity} = ${formatRupiah(item.lineTotal)}`
  );
  return [
    `Halo ${storeName}, saya ingin konfirmasi pesanan:`,
    `No. Pesanan: ${order.id}`,
    `Nama: ${order.recipientName}`,
    ...(order.phone ? [`No. HP: ${order.phone}`] : []),
    `Alamat: ${order.address}`,
    `Pengiriman: ${order.shippingLabel}`,
    `Pembayaran: ${order.paymentMethod}`,
    ...(order.note ? [`Catatan: ${order.note}`] : []),
    '',
    'Rincian Item:',
    ...itemLines,
    '',
    `Ongkir: ${formatRupiah(order.shippingFee)}`,
    `Total: ${formatRupiah(order.grandTotal)}`,
  ].join('\n');
}

export function buildOrderWhatsAppUrl(order, storeInfo) {
  const text = buildOrderWhatsAppMessage(order, storeInfo.name);
  return `https://wa.me/${storeInfo.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

/** Label & warna status pesanan untuk tampilan admin. */
export const ORDER_STATUS_META = {
  BARU: { label: 'Baru', className: 'bg-amber-50 text-amber-800 border-amber-200' },
  DIPROSES: { label: 'Diproses', className: 'bg-blue-50 text-blue-800 border-blue-200' },
  DIKIRIM: { label: 'Dikirim', className: 'bg-indigo-50 text-indigo-800 border-indigo-200' },
  SELESAI: { label: 'Selesai', className: 'bg-green-50 text-green-800 border-green-200' },
  DIBATALKAN: { label: 'Dibatalkan', className: 'bg-red-50 text-red-800 border-red-200' },
};

/** Langkah berikutnya yang boleh dipilih admin (sama dengan aturan di backend). */
export const NEXT_ORDER_STATUS = {
  BARU: ['DIPROSES', 'DIBATALKAN'],
  DIPROSES: ['DIKIRIM', 'DIBATALKAN'],
  DIKIRIM: ['SELESAI'],
  SELESAI: [],
  DIBATALKAN: [],
};
