import { useMemo, useState } from 'react';

// render sebagian dulu, sisanya ditambah tiap klik "Muat lebih banyak".
// kalau resetKey berubah (misal kata kunci baru), jumlahnya balik ke awal
export function useLoadMore(items, step = 8, resetKey = '') {
  const [state, setState] = useState({ key: resetKey, count: step });
  const count = state.key === resetKey ? state.count : step;

  const visibleItems = useMemo(() => items.slice(0, count), [items, count]);

  return {
    visibleItems,
    total: items.length,
    hasMore: count < items.length,
    loadMore: () => setState({ key: resetKey, count: count + step }),
  };
}
