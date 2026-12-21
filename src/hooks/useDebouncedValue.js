import { useEffect, useState } from 'react';

// nilai baru dipakai setelah user berhenti ngetik selama `delay` ms
export function useDebouncedValue(value, delay = 300) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    // ketikan berikutnya membatalkan timer sebelumnya
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
}
