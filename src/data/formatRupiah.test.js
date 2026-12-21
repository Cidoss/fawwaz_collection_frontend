import { describe, expect, it } from 'vitest';
import { formatRupiah } from './Catalog';

// Intl memakai spasi tak terputus (\u00a0) di antara "Rp" dan angka
const rp = (teks) => `Rp\u00a0${teks}`;

describe('formatRupiah', () => {
  it('angka biasa diformat dengan titik ribuan', () => {
    // Arrange
    const harga = 185000;

    // Act
    const hasil = formatRupiah(harga);

    // Assert
    expect(hasil).toBe(rp('185.000'));
  });

  it('angka desimal dibulatkan tanpa sen', () => {
    expect(formatRupiah(99999.6)).toBe(rp('100.000'));
  });

  it('nol dan angka dalam bentuk teks tetap terformat', () => {
    expect(formatRupiah(0)).toBe(rp('0'));
    expect(formatRupiah('250000')).toBe(rp('250.000'));
  });

  it('input yang bukan angka jadi Rp 0, bukan RpNaN', () => {
    expect(formatRupiah('abc')).toBe(rp('0'));
    expect(formatRupiah(undefined)).toBe(rp('0'));
    expect(formatRupiah(null)).toBe(rp('0'));
  });
});
