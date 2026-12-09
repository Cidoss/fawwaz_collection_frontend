import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function LoginPage({
  currentUser = null,
  onLogin = () => {},
  onLogout = () => {},
}) {
  const [name, setName] = useState(currentUser?.name || '');

  return (
    <div className="max-w-container mx-auto px-5 md:px-10 lg:px-[72px] py-12">
      <div className="max-w-lg rounded-3xl bg-bg-surface border border-border-subtle p-6 sm:p-8 space-y-6">
        <div className="space-y-2">
          <p className="text-[10px] font-semibold tracking-[0.18em] uppercase text-brand-primary">
            AKUN
          </p>
          <h1 className="font-display text-3xl sm:text-[38px] text-text-primary">
            {currentUser ? `Halo, ${currentUser.name}` : 'Belanja sebagai tamu'}
          </h1>
          <p className="text-xs sm:text-sm text-text-secondary">
            Simpan nama panggilan agar otomatis dipakai pada form CS dan checkout.
          </p>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            onLogin({ name: name.trim() || 'Pelanggan Tamu' });
          }}
          className="space-y-4"
        >
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Masukkan nama Anda"
            className="w-full h-11 px-4 rounded-2xl bg-bg-primary border border-border-subtle text-sm"
          />

          <div className="flex gap-3">
            <button
              type="submit"
              className="h-[52px] px-7 rounded-full bg-brand-primary text-white text-xs font-medium"
            >
              Simpan
            </button>
            {currentUser && (
              <button
                type="button"
                onClick={onLogout}
                className="h-[52px] px-6 rounded-full border border-border-subtle bg-bg-primary text-xs font-medium"
              >
                Keluar
              </button>
            )}
          </div>
        </form>

        <div className="pt-2 border-t border-border-subtle flex justify-between text-xs">
          <Link to="/favorit" className="text-brand-primary hover:underline">
            Favorit
          </Link>
          <Link to="/keranjang" className="text-brand-primary hover:underline">
            Keranjang →
          </Link>
        </div>
      </div>
    </div>
  );
}