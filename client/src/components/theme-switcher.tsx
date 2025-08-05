import { useTheme } from '@/hooks/use-theme';

const themes = [
  { 
    name: 'classic-light', 
    title: 'Classic Light',
    gradient: 'linear-gradient(135deg, #f8f9fa, #ffffff)'
  },
  { 
    name: 'classic-dark', 
    title: 'Classic Dark',
    gradient: 'linear-gradient(135deg, #1f1f1f, #2c2c2c)'
  },
  { 
    name: 'classic-blue', 
    title: 'Classic Blue',
    gradient: 'linear-gradient(135deg, #e7f0fa, #007bff)'
  },
  { 
    name: 'anim-glow', 
    title: 'Animated Glow',
    gradient: 'linear-gradient(135deg, #121212, #0ff)'
  },
  { 
    name: 'anim-slide', 
    title: 'Animated Slide',
    gradient: 'linear-gradient(135deg, #f2709c, #ff9472)'
  },
  { 
    name: 'anim-fade', 
    title: 'Animated Fade',
    gradient: 'linear-gradient(135deg, #0f2027, #2c5364)'
  },
  { 
    name: 'neon', 
    title: 'Neon',
    gradient: 'linear-gradient(135deg, #0d0d0d, #8b00ff)'
  },
] as const;

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="fixed top-1/2 right-5 transform -translate-y-1/2 z-50 bg-white/90 backdrop-blur-md rounded-xl p-2.5 border border-black/10">
      <div className="space-y-1">
        {themes.map((themeOption) => (
          <button
            key={themeOption.name}
            onClick={() => setTheme(themeOption.name as any)}
            className={`w-10 h-10 rounded-lg transition-all duration-300 border-2 hover:scale-110 ${
              theme === themeOption.name 
                ? 'border-blue-500 shadow-lg shadow-blue-500/30' 
                : 'border-transparent hover:border-blue-500'
            }`}
            style={{ background: themeOption.gradient }}
            title={themeOption.title}
          />
        ))}
      </div>
    </div>
  );
}
