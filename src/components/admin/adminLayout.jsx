import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Boxes,
  LogOut,
  Menu,
  X,
  ExternalLink,
} from 'lucide-react';

const NAV_ITEMS = [
  { to: '/admin', label: 'Ringkasan', icon: LayoutDashboard, end: true },
  { to: '/admin/stok', label: 'Matriks Stok', icon: Boxes },
];

export default function AdminLayout({
  title,
  subtitle,
  currentUser,
  dataError,
  onRestoreData,
  onLogout,
  children,
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const menuButtonRef = useRef(null);
  const closeButtonRef = useRef(null);
  const sidebarRef = useRef(null);

  const closeSidebar = useCallback(() => {
    setSidebarOpen(false);
    menuButtonRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!sidebarOpen) return undefined;

    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeSidebar();
        return;
      }

      if (event.key !== 'Tab') return;

      const focusable = Array.from(
        sidebarRef.current.querySelectorAll('a[href], button:not(:disabled)')
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [closeSidebar, sidebarOpen]);

  const handleLogoutClick = () => {
    onLogout();
  };

  return (
    <div className="min-h-screen bg-bg-primary text-text-primary font-sans">
      {/* Top Bar Mobile */}
      <header className="lg:hidden sticky top-0 z-30 bg-bg-primary border-b border-border-subtle px-4 h-16 flex items-center justify-between">
        <button
          ref={menuButtonRef}
          type="button"
          onClick={() => setSidebarOpen(true)}
          className="w-11 h-11 rounded-full inline-flex items-center justify-center hover:bg-bg-surface"
          aria-label="Buka menu navigasi admin"
          aria-expanded={sidebarOpen}
          aria-controls="admin-navigation"
        >
          <Menu className="w-5 h-5" />
        </button>
        <span className="font-display text-lg">Fawwaz Admin</span>
        <span className="text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-bg-surface border border-border-subtle">
          {currentUser?.role}
        </span>
      </header>

      <div className="max-w-container mx-auto px-4 md:px-6 lg:px-[72px] py-6 lg:py-8">
        <div className="flex gap-6 items-start">
          {/* Sidebar Desktop & Drawer Mobile */}
          <aside
            ref={sidebarRef}
            id="admin-navigation"
            aria-label="Panel navigasi admin"
            onClick={(event) => {
              if (event.target === event.currentTarget) closeSidebar();
            }}
            className={`${
              sidebarOpen ? 'fixed inset-0 z-40 flex bg-black/30 lg:static lg:bg-transparent' : 'hidden lg:block'
            } lg:w-[240px] shrink-0`}
          >
            <div className="w-[260px] lg:w-[240px] h-full lg:h-auto bg-bg-primary lg:bg-bg-surface lg:border border-border-subtle lg:rounded-3xl p-5 flex flex-col justify-between gap-8">
              <div className="space-y-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-display text-2xl leading-none text-text-primary">fawwaz</p>
                    <p className="text-[9px] tracking-[0.26em] uppercase text-text-secondary mt-1">
                      PANEL {currentUser?.role || 'ADMIN'}
                    </p>
                  </div>
                  <button
                    ref={closeButtonRef}
                    type="button"
                    onClick={closeSidebar}
                    className="lg:hidden w-11 h-11 rounded-full inline-flex items-center justify-center hover:bg-bg-surface"
                    aria-label="Tutup menu"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <nav className="space-y-1.5" aria-label="Navigasi Panel Admin">
                  {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
                    <NavLink
                      key={to}
                      to={to}
                      end={end}
                      onClick={closeSidebar}
                      className={({ isActive }) =>
                        `min-h-[44px] px-4 rounded-2xl text-sm flex items-center justify-between transition-colors ${
                          isActive
                            ? 'bg-brand-primary text-white font-semibold'
                            : 'text-text-primary hover:bg-bg-primary'
                        }`
                      }
                    >
                      <span className="inline-flex items-center gap-3">
                        <Icon className="w-4 h-4 shrink-0" />
                        <span>{label}</span>
                      </span>
                    </NavLink>
                  ))}
                </nav>
              </div>

              <div className="space-y-3 pt-4 border-t border-border-subtle">
                <Link
                  to="/"
                  className="min-h-[44px] px-4 rounded-2xl text-xs font-medium text-text-secondary hover:text-text-primary hover:bg-bg-primary flex items-center gap-2 transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Lihat Etalase Toko</span>
                </Link>

                <div className="px-4 py-2 rounded-2xl bg-bg-primary border border-border-subtle">
                  <p className="text-xs font-semibold text-text-primary truncate">
                    {currentUser?.name}
                  </p>
                  <p className="text-[11px] text-text-secondary">{currentUser?.role}</p>
                </div>

                <button
                  type="button"
                  onClick={handleLogoutClick}
                  className="w-full min-h-[44px] px-4 rounded-full border border-border-subtle hover:border-text-primary text-xs font-medium text-text-primary inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Keluar</span>
                </button>
              </div>
            </div>
          </aside>

          {/* Main Workspace */}
          <main className="flex-1 min-w-0 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 border-b border-border-subtle">
              <div>
                <h1 className="font-display text-3xl sm:text-[40px] leading-tight text-text-primary">
                  {title}
                </h1>
                {subtitle && <p className="text-sm text-text-secondary mt-1">{subtitle}</p>}
              </div>
            </div>

            {dataError && (
              <div
                role="alert"
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
              >
                <p>{dataError}</p>
                <button
                  type="button"
                  onClick={onRestoreData}
                  className="min-h-11 px-4 rounded-full border border-red-300 font-medium hover:bg-red-100"
                >
                  Pulihkan data
                </button>
              </div>
            )}

            {children}
          </main>
        </div>
      </div>
    </div>
  );
}