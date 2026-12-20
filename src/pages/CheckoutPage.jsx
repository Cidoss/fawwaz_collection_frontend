import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { INITIAL_CATALOG, STORE_INFO, formatRupiah } from '../data/Catalog';
import { JNE_SERVICES } from '../data/StoreContent';
import { createOrder } from '../service/api';
import { buildOrderWhatsAppUrl } from '../utils/order';

export default function CheckoutPage({
  catalog = INITIAL_CATALOG,
  cartLines = [],
  currentUser = null,
  onOrderCreated = () => {},
}) {
  const [recipientName, setRecipientName] = useState(currentUser?.name || '');
  const [phone, setPhone] = useState(currentUser?.phone || '');
  const [address, setAddress] = useState('');
  const [note, setNote] = useState('');
  const [selectedShipping, setSelectedShipping] = useState(JNE_SERVICES[0].id);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [createdOrder, setCreatedOrder] = useState(null);

  // Estimasi di layar. Total resmi dihitung ulang oleh server saat pesanan disimpan.
  const subtotal = useMemo(
    () =>
      cartLines.reduce((sum, line) => {
        const product = catalog.find((item) => item.id === line.variantId);
        return sum + (product ? product.price * line.quantity : 0);
      }, 0),
    [catalog, cartLines]
  );

  const shippingObj =
    JNE_SERVICES.find((srv) => srv.id === selectedShipping) || JNE_SERVICES[0];
  const grandTotal = subtotal + (cartLines.length > 0 ? shippingObj.fee : 0);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitError('');

    if (recipientName.trim().length < 3) {
      setSubmitError('Nama penerima minimal 3 karakter.');
      return;
    }
    if (address.trim().length < 10) {
      setSubmitError('Alamat tujuan minimal 10 karakter, lengkap dengan kota dan kode pos.');
      return;
    }

    setIsSubmitting(true);
    try {
      const order = await createOrder({
        recipientName: recipientName.trim(),
        ...(phone.trim() ? { phone: phone.trim() } : {}),
        address: address.trim(),
        shippingServiceId: shippingObj.id,
        paymentMethod: 'QRIS',
        ...(note.trim() ? { note: note.trim() } : {}),
        items: cartLines.map(({ variantId, size, quantity }) => ({ variantId, size, quantity })),
      });
      setCreatedOrder(order);
      onOrderCreated(order);
    } catch (error) {
      setSubmitError(error.message || 'Pesanan gagal disimpan. Silakan coba lagi.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Pesanan sudah tersimpan di database: tampilkan nomor pesanan & tombol WhatsApp
  if (createdOrder) {
    return (
      <div className="max-w-container mx-auto px-5 md:px-10 lg:px-[72px] py-16">
        <div className="max-w-xl mx-auto rounded-3xl bg-bg-surface border border-border-subtle p-8 sm:p-10 space-y-6 text-center">
          <CheckCircle2 className="w-12 h-12 text-brand-secondary mx-auto" />
          <div className="space-y-2">
            <p className="text-[10px] font-semibold tracking-[0.18em] uppercase text-brand-primary">
              PESANAN TERSIMPAN
            </p>
            <h1 className="font-display text-3xl text-text-primary">Terima kasih!</h1>
            <p className="text-sm text-text-secondary">
              Nomor pesanan Anda:{' '}
              <strong className="text-text-primary" data-testid="order-id">
                {createdOrder.id}
              </strong>
            </p>
          </div>

          <div className="rounded-2xl bg-bg-primary border border-border-subtle p-4 text-left text-xs sm:text-sm space-y-1.5">
            {createdOrder.items.map((item) => (
              <div key={`${item.variantId}-${item.size}`} className="flex justify-between gap-3">
                <span className="text-text-secondary">
                  {item.productName} ({item.size}) ×{item.quantity}
                </span>
                <span className="shrink-0">{formatRupiah(item.lineTotal)}</span>
              </div>
            ))}
            <div className="flex justify-between gap-3 text-text-secondary pt-1.5 border-t border-border-subtle">
              <span>Ongkos kirim ({createdOrder.shippingLabel})</span>
              <span>{formatRupiah(createdOrder.shippingFee)}</span>
            </div>
            <div className="flex justify-between gap-3 font-semibold text-text-primary">
              <span>Total</span>
              <span>{formatRupiah(createdOrder.grandTotal)}</span>
            </div>
          </div>

          <p className="text-xs text-text-secondary">
            Lanjutkan konfirmasi ke WhatsApp toko. Kode QRIS akan dikirim admin setelah stok
            dipastikan.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href={buildOrderWhatsAppUrl(createdOrder, STORE_INFO)}
              target="_blank"
              rel="noreferrer"
              className="h-[52px] px-7 rounded-full bg-brand-secondary hover:opacity-95 text-white text-xs font-medium inline-flex items-center justify-center"
            >
              Konfirmasi via WhatsApp
            </a>
            <Link
              to="/koleksi/wanita"
              className="h-[52px] px-7 rounded-full border border-border-subtle text-xs font-medium inline-flex items-center justify-center"
            >
              Belanja Lagi
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (cartLines.length === 0) {
    return (
      <div className="max-w-container mx-auto px-5 md:px-10 lg:px-[72px] py-16 text-center space-y-4">
        <h1 className="font-display text-3xl text-text-primary">Keranjang masih kosong</h1>
        <p className="text-sm text-text-secondary">
          Tambahkan produk ke keranjang sebelum meninjau pesanan.
        </p>
        <Link
          to="/koleksi/wanita"
          className="h-11 px-6 rounded-full bg-brand-primary text-white text-xs font-medium inline-flex items-center justify-center"
        >
          Lihat Koleksi Wanita
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-container mx-auto px-5 md:px-10 lg:px-[72px] py-12 space-y-8">
      <div className="space-y-2">
        <p className="text-[10px] font-semibold tracking-[0.18em] uppercase text-brand-primary">
          CHECKOUT &amp; KONFIRMASI
        </p>
        <h1 className="font-display text-4xl sm:text-[44px] leading-tight text-text-primary">
          Tinjau Pengiriman &amp; Pembayaran
        </h1>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 rounded-3xl bg-bg-surface border border-border-subtle p-6 sm:p-8 space-y-5">
          <div className="space-y-1.5">
            <label htmlFor="checkout-recipient" className="text-xs font-medium text-text-primary">
              Nama Penerima
            </label>
            <input
              id="checkout-recipient"
              type="text"
              required
              minLength={3}
              value={recipientName}
              onChange={(e) => setRecipientName(e.target.value)}
              placeholder="Nama lengkap penerima"
              className="w-full h-11 px-4 rounded-2xl bg-bg-primary border border-border-subtle text-sm"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="checkout-phone" className="text-xs font-medium text-text-primary">
              Nomor WhatsApp <span className="text-text-secondary">(opsional)</span>
            </label>
            <input
              id="checkout-phone"
              type="tel"
              inputMode="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="081234567890"
              className="w-full h-11 px-4 rounded-2xl bg-bg-primary border border-border-subtle text-sm"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="checkout-address" className="text-xs font-medium text-text-primary">
              Alamat Tujuan
            </label>
            <textarea
              id="checkout-address"
              rows={3}
              required
              minLength={10}
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Jalan, nomor rumah, kelurahan, kecamatan, kota, kode pos"
              className="w-full p-4 rounded-2xl bg-bg-primary border border-border-subtle text-sm"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="checkout-note" className="text-xs font-medium text-text-primary">
              Catatan <span className="text-text-secondary">(opsional)</span>
            </label>
            <input
              id="checkout-note"
              type="text"
              maxLength={500}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Contoh: tolong dibungkus kado"
              className="w-full h-11 px-4 rounded-2xl bg-bg-primary border border-border-subtle text-sm"
            />
          </div>

          <div className="space-y-2">
            <p className="text-xs font-medium text-text-primary">Layanan Pengiriman (JNE)</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {JNE_SERVICES.map((srv) => (
                <button
                  key={srv.id}
                  type="button"
                  onClick={() => setSelectedShipping(srv.id)}
                  aria-pressed={selectedShipping === srv.id}
                  className={`p-4 rounded-2xl border text-left transition-colors ${
                    selectedShipping === srv.id
                      ? 'bg-bg-primary border-brand-primary'
                      : 'bg-bg-primary/60 border-border-subtle'
                  }`}
                >
                  <p className="text-xs font-semibold text-text-primary">{srv.label}</p>
                  <p className="text-xs text-text-secondary mt-0.5">{formatRupiah(srv.fee)}</p>
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-bg-primary border border-border-subtle p-4">
            <p className="text-xs font-semibold text-text-primary">Metode Pembayaran: QRIS</p>
            <p className="text-xs text-text-secondary mt-1">
              Kode QRIS resmi toko akan dikirimkan setelah admin mengonfirmasi ketersediaan stok.
            </p>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-3xl bg-bg-surface border border-border-subtle p-6 sm:p-8 space-y-5">
          <h2 className="font-display text-2xl text-text-primary">Ringkasan Biaya</h2>
          <div className="space-y-2 text-xs sm:text-sm border-b border-border-subtle pb-4">
            <div className="flex justify-between text-text-secondary">
              <span>Subtotal Produk</span>
              <span>{formatRupiah(subtotal)}</span>
            </div>
            <div className="flex justify-between text-text-secondary">
              <span>Ongkos Kirim ({shippingObj.label})</span>
              <span>{formatRupiah(shippingObj.fee)}</span>
            </div>
          </div>
          <div className="flex justify-between items-baseline">
            <span className="text-sm font-medium text-text-primary">Estimasi Total</span>
            <span className="font-display text-2xl text-text-primary">
              {formatRupiah(grandTotal)}
            </span>
          </div>

          {submitError && (
            <div
              role="alert"
              className="rounded-2xl bg-red-50 border border-red-200 px-4 py-3 flex items-start gap-2 text-xs text-red-800"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{submitError}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full h-[52px] rounded-full bg-brand-primary hover:bg-brand-primary-hover text-white text-xs font-medium inline-flex items-center justify-center gap-2 disabled:opacity-60"
          >
            {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
            <span>{isSubmitting ? 'Menyimpan Pesanan...' : 'Buat Pesanan'}</span>
          </button>
          <p className="text-[11px] text-text-secondary text-center">
            Pesanan disimpan dulu, lalu Anda diarahkan ke WhatsApp toko untuk konfirmasi.
          </p>
          <Link
            to="/keranjang"
            className="block text-center text-xs text-text-secondary hover:text-brand-primary"
          >
            ← Kembali ke Keranjang
          </Link>
        </div>
      </form>
    </div>
  );
}
