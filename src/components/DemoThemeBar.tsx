import type { ThemePreset } from '../types/config';

interface DemoThemeBarProps {
  currentTheme: ThemePreset;
  onChangeTheme: (theme: ThemePreset) => void;
}

const PRESETS: { id: ThemePreset; label: string; swatch: string }[] = [
  { id: 'cobalt', label: 'Cobalt', swatch: '#165DFF' },
  { id: 'racing-green', label: 'Racing Green', swatch: '#0E8A5F' },
  { id: 'crimson', label: 'Crimson', swatch: '#C81E2B' },
  { id: 'bronze', label: 'Bronze', swatch: '#B88A44' },
];

export function DemoThemeBar({ currentTheme, onChangeTheme }: DemoThemeBarProps) {
  return (
    <aside
      aria-label="Переключатель акцента для презентации клиенту"
      className="fixed bottom-4 right-4 z-40 rounded-full bg-[#0A0A0B]/92 backdrop-blur-xl border border-white/15 px-3.5 py-2 shadow-2xl flex items-center gap-2"
    >
      <span className="text-[11px] font-medium text-[#9A9CA6] pl-1 hidden sm:inline">Акцент:</span>
      <div className="flex items-center gap-1.5">
        {PRESETS.map((preset) => {
          const active = preset.id === currentTheme;
          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => onChangeTheme(preset.id)}
              title={preset.label}
              className={`h-7 px-2.5 rounded-full border text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                active
                  ? 'border-[#F7F7F8] bg-[#1B1B1F] text-[#F7F7F8]'
                  : 'border-white/12 bg-transparent text-[#9A9CA6] hover:text-[#F7F7F8]'
              }`}
            >
              <span
                className="w-2.5 h-2.5 rounded-full"
                style={{ backgroundColor: preset.swatch }}
              />
              <span className="hidden sm:inline">{preset.label}</span>
            </button>
          );
        })}
      </div>
    </aside>
  );
}
