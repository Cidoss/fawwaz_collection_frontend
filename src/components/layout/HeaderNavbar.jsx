import { Link, NavLink } from 'react-router-dom';
import { Search, Heart, ShoppingBag, User, Menu } from 'lucide-react';
import { STORE_INFO } from '../../data/Catalog';

export default function HeaderNavbar({
  cartCount = 0,
  favoriteCount = 0,
  currentUser = null,
  onRequestLogin = () => {},
}) {
  const handleProtectedNavigation = (event) => {
    if (!currentUser) {
      event.preventDefault();
      onRequestLogin(event.currentTarget.getAttribute('href'));
    }
  };

  const navItems = [
    { label: 'Pria', to: '/koleksi/pria' },
    { label: 'Wanita', to: '/koleksi/wanita' },
    { label: 'Setelan', to: '/koleksi/setelan' },
    { label: 'Sarimbit', to: '/koleksi/sarimbit' },
    { label: 'Grosir', to: '/cs' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-bg-primary/95 backdrop-blur-sm border-b border-border-subtle/70">
      {/* Top Announcement Bar */}
      <div className="bg-text-primary text-white text-[11px] tracking-[0.14em] py-2 px-4 text-center">
        <span className="uppercase font-medium">WARISAN MOTIF, KEANGGUNAN MASA KINI</span>
        <span className="mx-3 opacity-50">•</span>
        <span className="tracking-normal text-white/85">
          Melayani ecer &amp; grosir · {STORE_INFO.hours}
        </span>
      </div>

      {/* Main Header */}
      <div className="max-w-container mx-auto px-5 md:px-10 lg:px-[72px] h-20 flex items-center justify-between">
        {/* Brand Logo + Store Location */}
        <Link to="/" className="flex flex-col items-start">
          <img
            src="/images/Logo.png"
            alt="Fawwaz Collection"
            width={3254}
            height={1216}
            className="w-14 h-8 sm:w-auto sm:h-12 object-contain mix-blend-multiply"
          />
          <span className="text-[10px] text-text-secondary mt-0.5 hidden sm:block">
            Lt. Dasar Blok H18 No. 3, Thamrin City
          </span>
        </Link>

        {/* Center Navigation */}
        <nav className="hidden md:flex items-center gap-8 lg:gap-10">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `text-[13.5px] transition-colors ${isActive
                  ? 'text-brand-primary font-medium'
                  : 'text-text-primary/85 hover:text-brand-primary'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Right Utility Icons */}
        <div className="flex items-center gap-0 sm:gap-5 text-text-primary">
          <Link
            to="/pencarian"
            aria-label="Pencarian"
            className="w-11 h-11 shrink-0 inline-flex items-center justify-center hover:text-brand-primary transition-colors"
          >
            <Search className="w-[19px] h-[19px]" strokeWidth={1.6} />
          </Link>

          <Link
            to="/favorit"
            onClick={handleProtectedNavigation}
            aria-label="Favorit"
            className="relative w-11 h-11 shrink-0 inline-flex items-center justify-center hover:text-brand-primary transition-colors"
          >
            <Heart className="w-[19px] h-[19px]" strokeWidth={1.6} />
            {favoriteCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-brand-primary text-white text-[10px] font-medium flex items-center justify-center">
                {favoriteCount}
              </span>
            )}
          </Link>

          <Link
            to="/keranjang"
            onClick={handleProtectedNavigation}
            aria-label="Keranjang"
            className="relative w-11 h-11 shrink-0 inline-flex items-center justify-center hover:text-brand-primary transition-colors"
          >
            <ShoppingBag className="w-[19px] h-[19px]" strokeWidth={1.6} />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-brand-primary text-white text-[10px] font-medium flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>

          <Link
            to="/akun"
            aria-label={currentUser ? `Akun, Halo ${currentUser.name || currentUser.username}` : 'Akun'}
            title={currentUser ? `Halo, ${currentUser.name || currentUser.username}` : undefined}
            className="w-11 h-11 sm:w-auto sm:min-w-[5rem] sm:px-2 shrink-0 hover:text-brand-primary transition-colors inline-flex flex-col items-center justify-center"
          >
            {currentUser && (
              <span className="max-w-[44px] sm:max-w-[96px] truncate text-[8px] sm:text-[10px] leading-3 text-center">
                Halo, {currentUser.name || currentUser.username}
              </span>
            )}
            <User className="w-[19px] h-[19px] shrink-0" strokeWidth={1.6} />
          </Link>

          <Link
            to="/menu"
            aria-label="Menu"
            className="md:hidden w-11 h-11 shrink-0 inline-flex items-center justify-center hover:text-brand-primary transition-colors"
          >
            <Menu className="w-5 h-5" strokeWidth={1.6} />
          </Link>
        </div>
      </div>
    </header>
  );
}