import { Link, NavLink } from 'react-router-dom';
import { Search, Heart, ShoppingBag, User, Menu } from 'lucide-react';
import { STORE_INFO } from '../../data/Catalog';

export default function HeaderNavbar({ cartCount, favoriteCount, currentUser }) {
  const navItems = [
    { label: 'Pria', to: '/koleksi/pria' },
    { label: 'Wanita', to: '/koleksi/wanita' },
    { label: 'Setelan', to: '/koleksi/setelan' },
    { label: 'Sarimbit', to: '/koleksi/sarimbit' },
    { label: 'Grosir', to: '/konsultasi' },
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
        <Link to="/" className="group flex flex-col">
          <span className="font-display text-2xl md:text-[26px] leading-none tracking-tight text-text-primary">
            fawwaz
          </span>
          <span className="text-[9px] tracking-[0.26em] uppercase text-text-primary/80 mt-0.5">
            COLLECTION
          </span>
          <span className="text-[10px] text-text-secondary mt-1 hidden sm:block">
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
                `text-[13.5px] transition-colors ${
                  isActive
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
        <div className="flex items-center gap-4 sm:gap-5 text-text-primary">
          <Link
            to="/pencarian"
            aria-label="Pencarian"
            className="p-1.5 hover:text-brand-primary transition-colors"
          >
            <Search className="w-[19px] h-[19px]" strokeWidth={1.6} />
          </Link>

          <Link
            to="/favorit"
            aria-label="Favorit"
            className="relative p-1.5 hover:text-brand-primary transition-colors"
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
            aria-label="Keranjang"
            className="relative p-1.5 hover:text-brand-primary transition-colors"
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
            aria-label="Akun"
            className="p-1.5 hover:text-brand-primary transition-colors inline-flex items-center gap-1.5"
          >
            <User className="w-[19px] h-[19px]" strokeWidth={1.6} />
            {currentUser && (
              <span className="text-xs font-medium hidden sm:inline">
                {currentUser.name.split(' ')[0]}
              </span>
            )}
          </Link>

          <Link
            to="/menu"
            aria-label="Menu"
            className="md:hidden p-1.5 hover:text-brand-primary transition-colors"
          >
            <Menu className="w-5 h-5" strokeWidth={1.6} />
          </Link>
        </div>
      </div>
    </header>
  );
}
