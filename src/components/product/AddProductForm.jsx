import { useState } from 'react';
import { PlusCircle } from 'lucide-react';

export default function AddProductForm({ onAddProduct }) {
  const [name, setName] = useState('');
  const [group, setGroup] = useState('Blus Batik Doby Ritsleting Belakang');
  const [motifSubtitle, setMotifSubtitle] = useState('');
  const [price, setPrice] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const priceValue = Number(price);
    if (!name.trim() || !Number.isFinite(priceValue) || priceValue < 50000) {
      setErrorMessage('Isi nama produk dan harga minimal Rp50.000.');
      return;
    }

    const newProduct = {
      id: `custom-${Date.now()}`,
      name: `${name.trim()}: ${motifSubtitle.trim() || 'Motif Baru'}`,
      shortTitle: name.trim(),
      motifSubtitle: motifSubtitle.trim() || 'Motif Eksklusif Toko',
      group,
      groupSubtitle: 'Koleksi terbaru',
      materialMeta: 'Batik Pilihan · Wanita',
      price: priceValue,
      isRecommended: false,
      description: 'Koleksi motif batik pilihan terbaru dari gerai Fawwaz Collection Thamrin City.',
      image: '/images/blus/blus-parang-sogan.webp',
      modelImage: '/images/blus/blus-parang-sogan-model.webp',
    };

    onAddProduct(newProduct);
    setName('');
    setMotifSubtitle('');
    setPrice('');
    setErrorMessage('');
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl bg-bg-surface border border-border-subtle p-6 mb-10 space-y-4"
    >
      <div className="space-y-1">
        <div className="flex items-center gap-2 text-brand-primary">
          <PlusCircle className="w-4 h-4" />
          <h3 className="text-xs font-semibold uppercase tracking-wider">
            Tambah Koleksi Motif Baru (Etalase Toko)
          </h3>
        </div>
        <p className="text-xs text-text-secondary">
          Foto contoh katalog akan dipakai untuk produk baru. Ganti dengan foto yang sesuai sebelum dipublikasikan.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="space-y-1.5">
          <label htmlFor="new-product-name" className="block text-xs font-medium text-text-primary">
            Nama produk
          </label>
          <input
            id="new-product-name"
            type="text"
            placeholder="Blus Batik Doby"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setErrorMessage('');
            }}
            required
            className="w-full h-11 px-4 rounded-xl bg-white border border-border-subtle text-xs text-text-primary focus:border-brand-primary"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="new-product-motif" className="block text-xs font-medium text-text-primary">
            Warna dan motif
          </label>
          <input
            id="new-product-motif"
            type="text"
            placeholder="Sogan, Parang"
            value={motifSubtitle}
            onChange={(e) => setMotifSubtitle(e.target.value)}
            className="w-full h-11 px-4 rounded-xl bg-white border border-border-subtle text-xs text-text-primary focus:border-brand-primary"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="new-product-group" className="block text-xs font-medium text-text-primary">
            Jenis produk
          </label>
          <select
            id="new-product-group"
            value={group}
            onChange={(e) => setGroup(e.target.value)}
            className="w-full h-11 px-4 rounded-xl bg-white border border-border-subtle text-xs text-text-primary focus:border-brand-primary"
          >
            <option value="Blus Batik Doby Ritsleting Belakang">Blus Batik Doby</option>
            <option value="Tunik Kombinasi Batik Doby dan Toyobo">Tunik Doby &amp; Toyobo</option>
            <option value="Kemeja Batik Kombinasi Kerah Rempel">Kemeja Kerah Rempel</option>
          </select>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="new-product-price" className="block text-xs font-medium text-text-primary">
            Harga (Rp)
          </label>
          <div className="flex gap-2">
            <input
              id="new-product-price"
              type="number"
              min="50000"
              step="5000"
              placeholder="250000"
              value={price}
              onChange={(e) => {
                setPrice(e.target.value);
                setErrorMessage('');
              }}
              required
              className="w-full min-w-0 h-11 px-4 rounded-xl bg-white border border-border-subtle text-xs text-text-primary focus:border-brand-primary"
            />
            <button
              type="submit"
              className="h-11 px-6 rounded-full bg-brand-primary hover:bg-brand-primary-hover text-white text-xs font-medium shrink-0 transition-colors"
            >
              Tambah
            </button>
          </div>
        </div>
      </div>
      {errorMessage && (
        <p role="alert" className="text-xs text-red-700">{errorMessage}</p>
      )}
    </form>
  );
}