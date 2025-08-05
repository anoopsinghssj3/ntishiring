import { useState, useEffect } from 'react';

type Theme = 'classic-light' | 'classic-dark' | 'classic-blue' | 'anim-glow' | 'anim-slide' | 'anim-fade' | 'neon';

export function useTheme() {
  const [theme, setTheme] = useState<Theme>('classic-light');

  useEffect(() => {
    const savedTheme = localStorage.getItem('selectedTheme') as Theme;
    if (savedTheme) {
      setTheme(savedTheme);
    }
  }, []);

  useEffect(() => {
    const body = document.body;
    // Remove all theme classes
    body.className = body.className.replace(/classic-\w+|anim-\w+|neon/g, '');
    // Add new theme class
    body.classList.add(theme, 'transition-all', 'duration-300');
    localStorage.setItem('selectedTheme', theme);
  }, [theme]);

  return { theme, setTheme };
}
