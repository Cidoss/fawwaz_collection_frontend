// Sesi login pengelola (simulasi). Data produk, stok, dan pesanan sudah
// disimpan di backend (PostgreSQL). Login sungguhan dengan JWT menyusul di Tugas 11.

const SESSION_KEY = 'fawwaz_admin_session_v2';

export const ADMIN_DEMO_ACCOUNTS = [
  {
    id: 'owner-01',
    username: 'owner',
    name: 'Pemilik Fawwaz Collection',
    role: 'OWNER',
    password: 'owner123',
  },
  {
    id: 'admin-01',
    username: 'admin',
    name: 'Staf Operasional',
    role: 'ADMIN',
    password: 'admin123',
  },
];

export function loadAdminSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const session = JSON.parse(raw);
    return session && typeof session.role === 'string' ? session : null;
  } catch {
    return null;
  }
}

export function saveAdminSession(user) {
  try {
    if (user) {
      localStorage.setItem(SESSION_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(SESSION_KEY);
    }
  } catch {
    // Penyimpanan browser tidak tersedia: sesi hanya bertahan sampai halaman ditutup
  }
}
