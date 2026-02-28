import React from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { Palette, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';

const PRESET_COLORS = [
  { name: 'Navy', value: '#0A1628' },
  { name: 'Teal', value: '#00C9B1' },
  { name: 'Purple', value: '#6B21A8' },
  { name: 'Indigo', value: '#3730A3' },
  { name: 'Slate', value: '#1E293B' },
  { name: 'Emerald', value: '#065F46' },
];

const PRESET_ACCENTS = [
  { name: 'Teal', value: '#00C9B1' },
  { name: 'Gold', value: '#F5C842' },
  { name: 'Orange', value: '#EA580C' },
  { name: 'Pink', value: '#DB2777' },
  { name: 'Blue', value: '#2563EB' },
  { name: 'Green', value: '#16A34A' },
];

export default function ThemeControlPanel() {
  const { primaryColor, accentColor, setPrimaryColor, setAccentColor, applyTheme } = useTheme();

  const handleApply = () => {
    applyTheme();
  };

  return (
    <div className="bg-white rounded-2xl shadow-card border border-navy-100 p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-gold-400/10 rounded-xl flex items-center justify-center">
          <Palette className="w-5 h-5 text-gold-600" />
        </div>
        <div>
          <h3 className="font-heading text-lg font-semibold text-navy-900">Theme Control</h3>
          <p className="text-navy-500 text-xs">Customize the platform's color scheme</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {/* Primary Color */}
        <div>
          <label className="block text-sm font-medium text-navy-700 mb-3">Primary Color</label>
          <div className="flex flex-wrap gap-2 mb-3">
            {PRESET_COLORS.map(c => (
              <button
                key={c.value}
                onClick={() => setPrimaryColor(c.value)}
                title={c.name}
                className="w-8 h-8 rounded-lg border-2 transition-all hover:scale-110 relative"
                style={{
                  backgroundColor: c.value,
                  borderColor: primaryColor === c.value ? '#00C9B1' : 'transparent',
                }}
              >
                {primaryColor === c.value && (
                  <Check className="w-3 h-3 text-white absolute inset-0 m-auto" />
                )}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <input
              type="color"
              value={primaryColor}
              onChange={e => setPrimaryColor(e.target.value)}
              className="w-10 h-10 rounded-lg cursor-pointer border border-navy-200"
            />
            <span className="text-sm text-navy-600 font-mono">{primaryColor}</span>
          </div>
        </div>

        {/* Accent Color */}
        <div>
          <label className="block text-sm font-medium text-navy-700 mb-3">Accent Color</label>
          <div className="flex flex-wrap gap-2 mb-3">
            {PRESET_ACCENTS.map(c => (
              <button
                key={c.value}
                onClick={() => setAccentColor(c.value)}
                title={c.name}
                className="w-8 h-8 rounded-lg border-2 transition-all hover:scale-110 relative"
                style={{
                  backgroundColor: c.value,
                  borderColor: accentColor === c.value ? '#0A1628' : 'transparent',
                }}
              >
                {accentColor === c.value && (
                  <Check className="w-3 h-3 text-white absolute inset-0 m-auto" />
                )}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <input
              type="color"
              value={accentColor}
              onChange={e => setAccentColor(e.target.value)}
              className="w-10 h-10 rounded-lg cursor-pointer border border-navy-200"
            />
            <span className="text-sm text-navy-600 font-mono">{accentColor}</span>
          </div>
        </div>
      </div>

      <div className="mt-6 flex items-center gap-3">
        <div className="flex items-center gap-2 flex-1">
          <div className="w-6 h-6 rounded-md" style={{ backgroundColor: primaryColor }} />
          <div className="w-6 h-6 rounded-md" style={{ backgroundColor: accentColor }} />
          <span className="text-xs text-navy-500">Preview</span>
        </div>
        <Button
          onClick={handleApply}
          className="bg-teal-500 hover:bg-teal-600 text-white px-6"
        >
          Apply Theme
        </Button>
      </div>
    </div>
  );
}
