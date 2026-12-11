import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { INITIAL_CATALOG, STORE_INFO, formatRupiah } from '../data/Catalog';
import { JNE_SERVICES } from '../data/StoreContent';

export default function CheckoutPage({
  catalog = INITIAL_CATALOG,
  cartLines = [],
  currentUser = null,
}) {
  const [recipientName, setRecipientName] = useState(currentUser?.name || '');
  const [address, setAddress] = useState('');
  const [selectedShipping, setSelectedShipping] = useState(JNE_SERVICES[0].id);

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

  const whatsappUrl = useMemo(() => {
    const itemLines = cartLines
      .map((line) => {
        const product = catalog.find((item) => item.id === line.variantId);
        if (!product) return null;
        return `- ${product.name} (${line.size}) x${line.quantity} = ${formatRupiah(
          product.price * line.quantity
        )}`;
      })
      .filter(Boolean);

    const text = [
      `Halo ${STORE_INFO.name}, saya ingin konfirmasi pesanan:`,
      `Nama: ${recipientName || 'Pelanggan'}`,
      `Alamat: ${address || '-'}`,
      `Pengiriman: ${shippingObj.label}`,
      `Pembayaran: QRIS`,
      '',
      'Rincian Item:',
      ...(itemLines.length > 0 ? itemLines : ['- (Belum ada item)']),
      '',
      `Estimasi Total: ${formatRupiah(grandTotal)}`,
    ].join('\n');

    return `https://wa.me/${STORE_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
  }, [address, cartLines, catalog, grandTotal, recipientName, shippingObj.label]);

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

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 rounded-3xl bg-bg-surface border border-border-subtle p-6 sm:p-8 space-y-5">
          <div className="space-y-1.5">
            <label
              htmlFor="checkout-recipient"
              className="text-xs font-medium text-text-primary"
            >
              Nama Penerima
            </label>
            <input
              id="checkout-recipient"
              type="text"
              value={recipientName}
              onChange={(e) => setRecipientName(e.target.value)}
              placeholder="Nama lengkap penerima"
              className="w-full h-11 px-4 rounded-2xl bg-bg-primary border border-border-subtle text-sm"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="checkout-address"
              className="text-xs font-medium text-text-primary"
            >
              Alamat Tujuan
            </label>
            <textarea
              id="checkout-address"
              rows={3}
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Jalan, nomor rumah, kelurahan, kecamatan, kota, kode pos"
              className="w-full p-4 rounded-2xl bg-bg-primary border border-border-subtle text-sm"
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
                  className={`p-4 rounded-2xl border text-left transition-colors ${
                    selectedShipping === srv.id
                      ? 'bg-bg-primary border-brand-primary'
                      : 'bg-bg-primary/60 border-border-subtle'
                  }`}
                >
                  <p className="text-xs font-semibold text-text-primary">{srv.label}</p>
                  <p className="text-xs text-text-secondary mt-0.5">
                    {formatRupiah(srv.fee)}
                  </p>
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
              <span>{formatRupiah(cartLines.length > 0 ? shippingObj.fee : 0)}</span>
            </div>
          </div>

          <div className="flex justify-between items-baseline">
            <span className="text-sm font-medium text-text-primary">Estimasi Total</span>
            <span className="font-display text-2xl text-text-primary">
              {formatRupiah(grandTotal)}
            </span>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="w-full h-[52px] rounded-full bg-brand-secondary hover:opacity-95 text-white text-xs font-medium inline-flex items-center justify-center"
          >
            Kirim Pesanan ke WhatsApp Toko
          </a>

          <Link
            to="/keranjang"
            className="block text-center text-xs text-text-secondary hover:text-brand-primary"
          >
            ← Kembali ke Keranjang
          </Link>
        </div>
      </div>
    </div>
  );
}