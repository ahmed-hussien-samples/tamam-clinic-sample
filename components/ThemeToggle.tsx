'use client';

import { useEffect, useState } from 'react';

const KEY = 'tamam-theme';

export function ThemeToggle({ dark, light }: { dark: string; light: string }) {
  const [mode, setMode] = useState<'light' | 'dark'>('light');
  useEffect(() => {
    const stored = window.localStorage.getItem(KEY);
    const initial =
      stored === 'dark' || stored === 'light'
        ? stored
        : document.documentElement.classList.contains('dark')
          ? 'dark'
          : 'light';
    setMode(initial);
    document.documentElement.classList.toggle('dark', initial === 'dark');
  }, []);
  return (
    <button
      type="button"
      className="tool"
      onClick={() => {
        const next = mode === 'dark' ? 'light' : 'dark';
        setMode(next);
        document.documentElement.classList.toggle('dark', next === 'dark');
        try {
          window.localStorage.setItem(KEY, next);
        } catch {
          /* ignore */
        }
      }}
    >
      {mode === 'dark' ? light : dark}
    </button>
  );
}
