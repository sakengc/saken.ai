import React from 'react';

interface MathToolbarProps {
  onInsertSymbol: (symbol: string) => void;
}

export const MathToolbar: React.FC<MathToolbarProps> = ({ onInsertSymbol }) => {
  const symbols = [
    { label: 'x²', latex: 'x^2' },
    { label: 'xⁿ', latex: 'x^{n}' },
    { label: '√x', latex: '\\sqrt{x}' },
    { label: 'a/b', latex: '\\frac{a}{b}' },
    { label: 'd/dx', latex: '\\frac{d}{dx}' },
    { label: '∫', latex: '\\int' },
    { label: '∫ a..b', latex: '\\int_{a}^{b}' },
    { label: 'sin(x)', latex: '\\sin(x)' },
    { label: 'cos(x)', latex: '\\cos(x)' },
    { label: 'ln(x)', latex: '\\ln(x)' },
    { label: 'log₂(x)', latex: '\\log_{2}(x)' },
    { label: '±', latex: '\\pm' },
    { label: 'π', latex: '\\pi' },
    { label: '∞', latex: '\\infty' },
    { label: 'θ', latex: '\\theta' },
    { label: 'eˣ', latex: 'e^{x}' },
  ];

  return (
    <div className="flex items-center gap-1.5 overflow-x-auto py-1.5 px-2 bg-gray-50 rounded-lg border border-gray-200 text-xs scrollbar-thin">
      <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 shrink-0 mr-1">
        Math Shortcuts:
      </span>
      {symbols.map((s, idx) => (
        <button
          key={idx}
          type="button"
          onClick={() => onInsertSymbol(s.latex)}
          className="shrink-0 px-2 py-1 bg-white hover:bg-gray-100 text-gray-800 font-serif italic text-xs rounded border border-gray-200 shadow-2xs transition-colors"
        >
          {s.label}
        </button>
      ))}
    </div>
  );
};
