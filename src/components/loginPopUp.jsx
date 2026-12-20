import { useEffect, useRef, useState } from 'react';
import { Eye, EyeOff, ShieldAlert, X } from 'lucide-react';
import useDialogFocus from '../hooks/useDialogFocus';

export default function LoginPopup({
  isOpen = false,
  onClose = () => {},
  onSwitchToRegister = () => {},
  onLogin = async () => {},
}) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const dialogRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setErrorMsg('');
      setPassword('');
    }
  }, [isOpen]);

  useDialogFocus(isOpen, dialogRef, onClose);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setIsSubmitting(true);
    try {
      // Username & password dikirim ke backend; password dicek dengan bcrypt di server
      await onLogin(username.trim(), password);
    } catch (error) {
      // 401 (username/password salah), 429 (terlalu banyak percobaan), atau server mati
      setErrorMsg(error.message || 'Login gagal. Silakan coba lagi.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="login-popup-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        className="relative w-full max-w-md rounded-3xl bg-bg-surface border border-border-subtle shadow-2xl p-6 sm:p-8 space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup pop-up login"
          className="absolute top-5 right-5 w-11 h-11 rounded-full bg-bg-primary border border-text-secondary hover:border-text-primary flex items-center justify-center text-text-secondary hover:text-text-primary transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="space-y-1.5 pr-8">
          <p className="text-[10px] font-semibold tracking-[0.18em] uppercase text-brand-primary">
            AKUN FAWWAZ COLLECTION
          </p>
          <h2
            id="login-popup-title"
            className="font-display text-3xl text-text-primary leading-tight"
          >
            Login ke Akun
          </h2>
          <p className="text-xs text-text-secondary">
            Masukkan username dan password untuk melanjutkan.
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
            <label htmlFor="login-username" className="block text-xs font-medium text-text-primary">
              Username
            </label>
            <input
              id="login-username"
              data-dialog-initial-focus
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Masukkan username"
              className="w-full h-11 px-4 rounded-2xl bg-bg-primary border border-text-secondary text-sm focus:border-brand-primary"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="login-password" className="block text-xs font-medium text-text-primary">
              Password
            </label>
            <div className="flex">
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Masukkan password"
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

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full h-[50px] rounded-full bg-brand-primary hover:bg-brand-primary-hover text-white text-xs font-medium transition-colors disabled:opacity-60"
          >
            {isSubmitting ? 'Memeriksa...' : 'Login'}
          </button>

          {/* Klik langsung pindah ke RegisterPopup tanpa syarat login */}
          <div className="pt-1 text-center">
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onSwitchToRegister();
              }}
              className="text-xs font-medium text-brand-primary hover:underline cursor-pointer"
            >
              Register -&gt;
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}