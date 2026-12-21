import { describe, expect, it } from 'vitest';
import { getAddableQuantity } from './stock';

const produk = {
  id: 'blus-parang-sogan',
  skuStock: { S: 0, M: 3, L: 5, XL: 0, XXL: 0 },
};

describe('getAddableQuantity', () => {
  it('keranjang kosong: boleh tambah sebanyak stok ukuran', () => {
    // Arrange
    const keranjang = [];

    // Act
    const hasil = getAddableQuantity(produk, 'L', keranjang);

    // Assert
    expect(hasil).toBe(5);
  });

  it('dikurangi jumlah yang udah ada di keranjang', () => {
    const keranjang = [
      { variantId: 'blus-parang-sogan', size: 'L', quantity: 2 },
      { variantId: 'blus-parang-sogan', size: 'M', quantity: 1 },
      { variantId: 'tunik-ceplok-navy', size: 'L', quantity: 4 },
    ];

    const hasil = getAddableQuantity(produk, 'L', keranjang);

    expect(hasil).toBe(3);
  });

  it('gak pernah minus walau isi keranjang melebihi stok', () => {
    const keranjang = [{ variantId: 'blus-parang-sogan', size: 'M', quantity: 10 }];

    const hasil = getAddableQuantity(produk, 'M', keranjang);

    expect(hasil).toBe(0);
  });

  it('ukuran yang stoknya habis atau gak dikenal hasilnya 0', () => {
    expect(getAddableQuantity(produk, 'S')).toBe(0);
    expect(getAddableQuantity(produk, 'XXXL')).toBe(0);
  });

  it('data produk kosong atau stok gak valid tetap aman', () => {
    const produkRusak = { id: 'x', skuStock: { M: 'abc', L: -4 } };

    expect(getAddableQuantity(undefined, 'M')).toBe(0);
    expect(getAddableQuantity(produkRusak, 'M')).toBe(0);
    expect(getAddableQuantity(produkRusak, 'L')).toBe(0);
  });
});
