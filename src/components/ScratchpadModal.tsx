import React, { useState } from 'react';
import { X, BookOpen, PenTool, CheckCircle2, Copy } from 'lucide-react';
import { MathRenderer } from './MathRenderer';

interface ScratchpadModalProps {
  isOpen: boolean;
  onClose: () => void;
  topic?: string;
}

export const ScratchpadModal: React.FC<ScratchpadModalProps> = ({ isOpen, onClose, topic = '' }) => {
  const [scratchText, setScratchText] = useState('');
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  if (!isOpen) return null;

  const algebraFormulas = [
    { title: 'Quadratic Formula', formula: 'x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}' },
    { title: 'Product Property of Logs', formula: '\\log_b(M \\cdot N) = \\log_b(M) + \\log_b(N)' },
    { title: 'Quotient Property of Logs', formula: '\\log_b\\left(\\frac{M}{N}\\right) = \\log_b(M) - \\log_b(N)' },
    { title: 'Slope-Intercept Form', formula: 'y = mx + b' },
  ];

  const calculusFormulas = [
    { title: 'Power Rule', formula: '\\frac{d}{dx}[x^n] = n \\cdot x^{n-1}' },
    { title: 'Chain Rule', formula: '\\frac{d}{dx}[f(g(x))] = f\'(g(x)) \\cdot g\'(x)' },
    { title: 'Product Rule', formula: '\\frac{d}{dx}[u \\cdot v] = u\'v + uv\'' },
    { title: 'Integration by Parts', formula: '\\int u \\, dv = uv - \\int v \\, du' },
    { title: 'Fundamental Theorem of Calculus', formula: '\\int_{a}^{b} f(x) \\, dx = F(b) - F(a)' },
  ];

  const copyFormula = (formula: string, idx: number) => {
    navigator.clipboard.writeText(`$${formula}$`);
    setCopiedIndex(idx);
    setTimeout(() => setCopiedIndex(null), 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/50 backdrop-blur-xs p-4 overflow-y-auto">
      <div className="bg-white border border-gray-200 rounded-xl shadow-2xl w-full max-w-4xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-4 bg-gray-900 text-white flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <PenTool className="w-4 h-4 text-blue-400" />
            <h3 className="font-semibold text-sm tracking-tight">Student Math Scratchpad & Formula Guide</h3>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white p-1 rounded-lg transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6 overflow-y-auto">
          {/* Left Column: Formulas & Rules */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2 text-gray-900 font-semibold text-xs">
              <BookOpen className="w-3.5 h-3.5 text-blue-600" />
              <span>Algebra & Calculus Formula Reference</span>
            </div>

            <div className="space-y-3">
              <h4 className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Algebra Essentials</h4>
              <div className="space-y-2">
                {algebraFormulas.map((item, i) => (
                  <div
                    key={i}
                    className="p-3 bg-gray-50 rounded-lg border border-gray-200 flex items-center justify-between"
                  >
                    <div>
                      <span className="text-xs font-semibold text-gray-900 block">{item.title}</span>
                      <MathRenderer content={`$${item.formula}$`} className="text-xs font-serif italic text-gray-900 mt-1" />
                    </div>
                    <button
                      onClick={() => copyFormula(item.formula, i)}
                      className="p-1.5 text-gray-400 hover:text-gray-900 rounded-md hover:bg-gray-200 transition-colors"
                      title="Copy LaTeX formula"
                    >
                      {copiedIndex === i ? <CheckCircle2 className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                ))}
              </div>

              <h4 className="text-[10px] font-bold uppercase tracking-widest text-gray-400 pt-2">Calculus Core Rules</h4>
              <div className="space-y-2">
                {calculusFormulas.map((item, i) => (
                  <div
                    key={i + 10}
                    className="p-3 bg-gray-50 rounded-lg border border-gray-200 flex items-center justify-between"
                  >
                    <div>
                      <span className="text-xs font-semibold text-gray-900 block">{item.title}</span>
                      <MathRenderer content={`$${item.formula}$`} className="text-xs font-serif italic text-gray-900 mt-1" />
                    </div>
                    <button
                      onClick={() => copyFormula(item.formula, i + 10)}
                      className="p-1.5 text-gray-400 hover:text-gray-900 rounded-md hover:bg-gray-200 transition-colors"
                      title="Copy LaTeX formula"
                    >
                      {copiedIndex === (i + 10) ? <CheckCircle2 className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Scratchpad Notepad */}
          <div className="flex flex-col space-y-3">
            <label className="text-xs font-semibold text-gray-900 flex items-center justify-between">
              <span>Your Step-by-Step Draft Workspace</span>
              <span className="text-[10px] text-gray-400 font-normal">Use LaTeX $...$ to preview</span>
            </label>
            <textarea
              value={scratchText}
              onChange={(e) => setScratchText(e.target.value)}
              placeholder="Jot down your intermediate math steps, values of u and v, or quadratic factors here before sending to Socrates...&#10;&#10;e.g. u = x, dv = e^{2x}dx&#10;du = dx, v = 0.5 * e^{2x}"
              className="w-full flex-1 min-h-[220px] p-3.5 bg-white border border-gray-200 rounded-lg text-xs font-serif italic focus:ring-1 focus:ring-gray-900 focus:outline-none resize-none text-gray-900 placeholder-gray-400"
            />

            {scratchText.trim() && (
              <div className="p-3 bg-gray-50 border border-dashed border-gray-300 rounded-lg">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-1">Live Equation Preview:</span>
                <MathRenderer content={scratchText} className="text-xs text-gray-900 font-serif italic" />
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3 bg-gray-50 border-t border-gray-200 flex items-center justify-between">
          <p className="text-[11px] text-gray-500">
            Scratchpad notes are temporary and help you draft reasoning before sending.
          </p>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-900 hover:bg-gray-800 text-white font-medium text-xs rounded-lg transition-colors shadow-2xs"
          >
            Done Working
          </button>
        </div>
      </div>
    </div>
  );
};
