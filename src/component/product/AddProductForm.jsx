import { useState } from 'react';
import { PlusCircle } from 'lucide-react';

export default function AddProductForm({ onAddProduct }) {
  const [name, setName] = useState('');
  const [group, setGroup] = useState('Blus Batik Doby Ritsleting Belakang');
  const [motifSubtitle, setMotifSubtitle] = useState('');
  const [price, setPrice] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !price) return;

    const newProduct = {
      id: `custom-${Date.now()}`,
      name: `${name.trim()} — ${motifSubtitle.trim() || 'Motif Baru'}`,
      shortTitle: name.trim(),
      motifSubtitle: motifSubtitle.trim() || 'Motif Eksklusif Toko',
      group,
      groupSubtitle: 'Koleksi terbaru',
      materialMeta: 'Batik Pilihan · Wanita',
      price: Number(price),
      isRecommended: false,
      description: 'Koleksi motif batik pilihan terbaru dari gerai Fawwaz Collection Thamrin City.',
      image: '/images/blus/blus-parang-sogan.webp',
      modelImage: '/images/blus/blus-parang-sogan-model.webp',
    };

    onAddProduct(newProduct);
    setName('');
    setMotifSubtitle('');
    setPrice('');
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl bg-bg-surface border border-border-subtle p-6 mb-10 space-y-4"
    >
      <div className="flex items-center gap-2 text-brand-primary">
        <PlusCircle className="w-4 h-4" />
        <h3 className="text-xs font-semibold uppercase tracking-wider">
          Tambah Koleksi Motif Baru (Etalase Toko)
        </h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <input
          type="text"
          placeholder="Nama model (mis. Blus Batik Doby)"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="h-11 px-4 rounded-xl bg-white border border-border-subtle text-xs text-text-primary focus:outline-none focus:border-brand-primary"
        />

        <input
          type="text"
          placeholder="Warna & motif (mis. Sogan — Parang)"
          value={motifSubtitle}
          onChange={(e) => setMotifSubtitle(e.target.value)}
          className="h-11 px-4 rounded-xl bg-white border border-border-subtle text-xs text-text-primary focus:outline-none focus:border-brand-primary"
        />

        <select
          value={group}
          onChange={(e) => setGroup(e.target.value)}
          className="h-11 px-4 rounded-xl bg-white border border-border-subtle text-xs text-text-primary focus:outline-none focus:border-brand-primary"
        >
          <option value="Blus Batik Doby Ritsleting Belakang">Blus Batik Doby</option>
          <option value="Tunik Kombinasi Batik Doby dan Toyobo">Tunik Doby &amp; Toyobo</option>
          <option value="Kemeja Batik Kombinasi Kerah Rempel">Kemeja Kerah Rempel</option>
        </select>

        <div className="flex gap-2">
          <input
            type="number"
            min="50000"
            step="5000"
            placeholder="Harga (Rp)"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
            className="w-full h-11 px-4 rounded-xl bg-white border border-border-subtle text-xs text-text-primary focus:outline-none focus:border-brand-primary"
          />
          <button
            type="submit"
            className="h-11 px-6 rounded-full bg-brand-primary hover:bg-brand-primary-hover text-white text-xs font-medium shrink-0 transition-colors"
          >
            Tambah
          </button>
        </div>
      </div>
    </form>
  );
}