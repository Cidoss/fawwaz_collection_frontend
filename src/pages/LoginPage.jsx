import { Link, useNavigate } from 'react-router-dom';
import { LogIn, LogOut, UserCheck, UserPlus } from 'lucide-react';

export default function LoginPage({
  currentUser = null,
  onLogout = () => {},
  onOpenLogin = () => {},
  onOpenRegister = () => {},
}) {
  const navigate = useNavigate();

  if (!currentUser) {
    return (
      <div className="max-w-container mx-auto px-5 md:px-10 lg:px-[72px] py-16">
        <div className="max-w-md mx-auto rounded-3xl bg-bg-surface border border-border-subtle p-6 sm:p-8 text-center space-y-5">
          <div className="space-y-1.5">
            <p className="text-[10px] font-semibold tracking-[0.18em] uppercase text-brand-primary">
              AKUN PELANGGAN
            </p>
            <h1 className="font-display text-3xl text-text-primary">
              Masuk atau Daftar Akun
            </h1>
            <p className="text-xs text-text-secondary">
              Silakan login atau register terlebih dahulu untuk menyimpan favorit, keranjang, dan melanjutkan checkout.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-1">
            <button
              type="button"
              onClick={onOpenLogin}
              className="h-11 px-6 rounded-full bg-brand-primary hover:bg-brand-primary-hover text-white text-xs font-medium inline-flex items-center justify-center gap-2 transition-colors"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>Login</span>
            </button>
            <button
              type="button"
              onClick={onOpenRegister}
              className="h-11 px-6 rounded-full border border-border-subtle bg-bg-primary hover:border-text-primary text-text-primary text-xs font-medium inline-flex items-center justify-center gap-2 transition-colors"
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>Register</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-container mx-auto px-5 md:px-10 lg:px-[72px] py-12">
      <div className="max-w-lg rounded-3xl bg-bg-surface border border-border-subtle p-6 sm:p-8 space-y-6">
        <div className="space-y-2">
          <p className="text-[10px] font-semibold tracking-[0.18em] uppercase text-brand-primary">
            AKUN PELANGGAN
          </p>
          <h1 className="font-display text-3xl sm:text-[38px] text-text-primary">
            Halo, {currentUser.username || currentUser.name}
          </h1>
          <p className="text-xs sm:text-sm text-text-secondary">
            Akun demo, favorit, dan keranjang hanya tersedia selama halaman ini terbuka, lalu hilang saat halaman dimuat ulang.
          </p>
        </div>

        <div className="rounded-2xl bg-bg-primary border border-border-subtle p-4 space-y-1">
          <div className="flex items-center gap-2 text-brand-secondary text-xs font-semibold">
            <UserCheck className="w-4 h-4" />
            <span>Sesi Aktif</span>
          </div>
          <p className="text-sm font-medium text-text-primary">
            Username: {currentUser.username || currentUser.name}
          </p>
          {currentUser.gmail && (
            <p className="text-xs text-text-secondary">Gmail: {currentUser.gmail}</p>
          )}
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            to="/checkout"
            className="h-12 px-7 rounded-full bg-brand-primary hover:bg-brand-primary-hover text-white text-xs font-medium inline-flex items-center transition-colors"
          >
            Lanjut ke Checkout
          </Link>
          <button
            type="button"
            onClick={() => {
              onLogout();
              navigate('/');
            }}
            className="h-12 px-6 rounded-full border border-border-subtle bg-bg-primary hover:border-text-primary text-xs font-medium inline-flex items-center gap-2 transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Keluar</span>
          </button>
        </div>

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