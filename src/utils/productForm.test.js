import { describe, expect, it } from 'vitest';
import { EMPTY_FORM, toProductPayload } from './productForm';

const isiForm = {
  ...EMPTY_FORM,
  name: '  Blus Batik Parang Sogan  ',
  motifSubtitle: ' Parang Sogan ',
  price: '185000',
  costPrice: '120000',
  stock: '12',
  image: ' /images/blus/blus-parang-sogan.webp ',
};

describe('toProductPayload', () => {
  it('teks di-trim dan angka diubah jadi number', () => {
    // Arrange
    const values = isiForm;

    // Act
    const payload = toProductPayload(values);

    // Assert
    expect(payload.name).toBe('Blus Batik Parang Sogan');
    expect(payload.motifSubtitle).toBe('Parang Sogan');
    expect(payload.image).toBe('/images/blus/blus-parang-sogan.webp');
    expect(payload.price).toBe(185000);
    expect(payload.stock).toBe(12);
    expect(payload.costPrice).toBe(120000);
  });

  it('harga modal gak ikut dikirim kalau bukan Owner', () => {
    const payload = toProductPayload(isiForm, { includeCostPrice: false });

    expect(payload).not.toHaveProperty('costPrice');
  });

  it('harga modal kosong dikirim sebagai null', () => {
    const payload = toProductPayload({ ...isiForm, costPrice: '' });

    expect(payload.costPrice).toBeNull();
  });

  it('field opsional yang kosong atau cuma spasi gak dikirim', () => {
    const payload = toProductPayload({
      ...isiForm,
      description: '   ',
      shortTitle: 'Parang Sogan',
    });

    expect(payload).not.toHaveProperty('description');
    expect(payload).not.toHaveProperty('modelImage');
    expect(payload.shortTitle).toBe('Parang Sogan');
  });

  it('harga yang bukan angka jadi NaN, biar ditolak validasi backend', () => {
    const payload = toProductPayload({ ...isiForm, price: 'seratus ribu' });

    expect(payload.price).toBeNaN();
  });
});
