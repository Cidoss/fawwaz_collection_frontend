import { useEffect, useRef, useState } from 'react';
import { Eye, EyeOff, ShieldAlert, X } from 'lucide-react';
import useDialogFocus from '../hooks/useDialogFocus';

export default function RegisterPopup({
  isOpen = false,
  onClose = () => {},
  onSwitchToLogin = () => {},
  onRegister = async () => {},
}) {
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [gmail, setGmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const dialogRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setErrorMsg('');
      setPassword('');
      setConfirmPassword('');
    }
  }, [isOpen]);

  useDialogFocus(isOpen, dialogRef, onClose);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    const cleanName = name.trim();
    const cleanUsername = username.trim();
    const cleanGmail = gmail.trim().toLowerCase();
    const cleanPhone = phone.trim();

    // Pengecekan cepat di browser; aturan yang sama juga divalidasi ulang di backend
    if (!cleanName || !cleanUsername || !cleanGmail || !password || !confirmPassword) {
      setErrorMsg('Semua kolom wajib diisi.');
      return;
    }
    if (!/^[a-zA-Z0-9_.]{3,30}$/.test(cleanUsername)) {
      setErrorMsg('Username 3–30 karakter, hanya huruf, angka, titik, dan garis bawah.');
      return;
    }
    if (!cleanGmail.endsWith('@gmail.com')) {
      setErrorMsg('Gunakan alamat email @gmail.com yang valid.');
      return;
    }
    if (password.length < 8) {
      setErrorMsg('Password minimal 8 karakter.');
      return;
    }
    if (password !== confirmPassword) {
      setErrorMsg('Confirm password tidak cocok dengan password.');
      return;
    }

    setIsSubmitting(true);
    try {
      await onRegister({
        name: cleanName,
        username: cleanUsername,
        gmail: cleanGmail,
        ...(cleanPhone ? { phone: cleanPhone } : {}),
        password,
      });
    } catch (error) {
      // Contoh: username/email sudah terdaftar (409) atau format tidak valid (400)
      setErrorMsg(error.message || 'Registrasi gagal. Silakan coba lagi.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="register-popup-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        className="relative w-full max-w-md rounded-3xl bg-bg-surface border border-border-subtle shadow-2xl p-6 sm:p-8 space-y-5 max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup pop-up register"
          className="absolute top-5 right-5 w-11 h-11 rounded-full bg-bg-primary border border-text-secondary hover:border-text-primary flex items-center justify-center text-text-secondary hover:text-text-primary transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="space-y-1.5 pr-8">
          <p className="text-[10px] font-semibold tracking-[0.18em] uppercase text-brand-primary">
            AKUN FAWWAZ COLLECTION
          </p>
          <h2
            id="register-popup-title"
            className="font-display text-3xl text-text-primary leading-tight"
          >
            Register Akun Baru
          </h2>
          <p className="text-xs text-text-secondary">
            Buat akun pelanggan untuk mengakses favorit dan keranjang belanja.
          </p>
        </div>

        {errorMsg && (
          <div
            role="alert"
            className="rounded-2xl bg-red-50 border border-red-200 px-4 py-3 flex items-start gap-2.5 text-xs text-red-700"
          >
            <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="reg-name" className="block text-xs font-medium text-text-primary">
              Nama
            </label>
            <input
              id="reg-name"
              data-dialog-initial-focus
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Masukkan nama"
              className="w-full h-11 px-4 rounded-2xl bg-bg-primary border border-text-secondary text-sm focus:border-brand-primary"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="reg-username" className="block text-xs font-medium text-text-primary">
              Username
            </label>
            <input
              id="reg-username"
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Masukkan username"
              className="w-full h-11 px-4 rounded-2xl bg-bg-primary border border-text-secondary text-sm focus:border-brand-primary"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="reg-gmail" className="block text-xs font-medium text-text-primary">
              Gmail
            </label>
            <input
              id="reg-gmail"
              type="email"
              required
              value={gmail}
              onChange={(e) => setGmail(e.target.value)}
              placeholder="nama@gmail.com"
              className="w-full h-11 px-4 rounded-2xl bg-bg-primary border border-text-secondary text-sm focus:border-brand-primary"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="reg-phone" className="block text-xs font-medium text-text-primary">
              Nomor WhatsApp <span className="text-text-secondary">(opsional)</span>
            </label>
            <input
              id="reg-phone"
              type="tel"
              inputMode="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="081234567890"
              className="w-full h-11 px-4 rounded-2xl bg-bg-primary border border-text-secondary text-sm focus:border-brand-primary"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="reg-password" className="block text-xs font-medium text-text-primary">
              Password
            </label>
            <div className="flex">
              <input
                id="reg-password"
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimal 8 karakter"
                className="min-w-0 flex-1 h-11 pl-4 rounded-l-2xl bg-bg-primary border border-text-secondary border-r-0 text-sm focus:border-brand-primary"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label="Tampilkan atau sembunyikan password"
                className="w-11 h-11 shrink-0 rounded-r-2xl bg-bg-primary border border-text-secondary border-l-0 inline-flex items-center justify-center text-text-secondary hover:text-text-primary"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="reg-confirm-password"
              className="block text-xs font-medium text-text-primary"
            >
              Confirm Password
            </label>
            <input
              id="reg-confirm-password"
              type={showPassword ? 'text' : 'password'}
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Ulangi password"
              className="w-full h-11 px-4 rounded-2xl bg-bg-primary border border-text-secondary text-sm focus:border-brand-primary"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full h-[50px] rounded-full bg-brand-primary hover:bg-brand-primary-hover text-white text-xs font-medium transition-colors disabled:opacity-60"
          >
            {isSubmitting ? 'Mendaftarkan...' : 'Register'}
          </button>

          {/* Klik langsung pindah ke LoginPopup */}
          <div className="pt-1 text-center">
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onSwitchToLogin();
              }}
              className="text-xs font-medium text-brand-primary hover:underline cursor-pointer"
            >
              Login -&gt;
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}