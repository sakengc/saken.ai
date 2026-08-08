import React, { useState } from 'react';
import { X, Plus, Sparkles } from 'lucide-react';
import { MathProblem, SubjectCategory, ProblemDifficulty } from '../types';
import { MathRenderer } from './MathRenderer';

interface CustomProblemModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddProblem: (problem: MathProblem) => void;
}

export const CustomProblemModal: React.FC<CustomProblemModalProps> = ({
  isOpen,
  onClose,
  onAddProblem,
}) => {
  const [category, setCategory] = useState<SubjectCategory>('algebra');
  const [topic, setTopic] = useState('');
  const [title, setTitle] = useState('');
  const [statement, setStatement] = useState('');
  const [latexFormula, setLatexFormula] = useState('');
  const [difficulty, setDifficulty] = useState<ProblemDifficulty>('Medium');
  const [conceptInput, setConceptInput] = useState('');
  const [keyConcepts, setKeyConcepts] = useState<string[]>([]);

  if (!isOpen) return null;

  const handleAddConcept = () => {
    if (conceptInput.trim() && !keyConcepts.includes(conceptInput.trim())) {
      setKeyConcepts([...keyConcepts, conceptInput.trim()]);
      setConceptInput('');
    }
  };

  const handleRemoveConcept = (index: number) => {
    setKeyConcepts(keyConcepts.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !latexFormula.trim() || !topic.trim()) return;

    const newProblem: MathProblem = {
      id: `custom-${Date.now()}`,
      category,
      topic: topic.trim(),
      title: title.trim(),
      statement: statement.trim() || 'Solve the following math problem step-by-step with Socratic guidance:',
      latexFormula: latexFormula.trim(),
      difficulty,
      keyConcepts: keyConcepts.length > 0 ? keyConcepts : ['Critical Thinking', 'Problem Solving'],
    };

    onAddProblem(newProblem);
    onClose();
    // Reset form
    setTitle('');
    setTopic('');
    setStatement('');
    setLatexFormula('');
    setKeyConcepts([]);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/50 backdrop-blur-xs p-4 overflow-y-auto">
      <div className="bg-white border border-gray-200 rounded-xl shadow-2xl w-full max-w-xl overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 bg-gray-900 text-white flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Sparkles className="w-4 h-4 text-blue-400" />
            <h3 className="font-semibold text-sm tracking-tight">Add Custom Math Problem</h3>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white p-1 rounded-lg transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-1">
                Subject Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as SubjectCategory)}
                className="w-full p-2 bg-white border border-gray-200 rounded-lg text-xs font-medium focus:ring-1 focus:ring-gray-900 focus:outline-none text-gray-900"
              >
                <option value="algebra">Algebra</option>
                <option value="calculus">Calculus</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-1">
                Difficulty Level
              </label>
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value as ProblemDifficulty)}
                className="w-full p-2 bg-white border border-gray-200 rounded-lg text-xs font-medium focus:ring-1 focus:ring-gray-900 focus:outline-none text-gray-900"
              >
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
                <option value="AP Level">AP Level</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-1">
              Topic Unit <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Implicit Differentiation, Quadratic Systems"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="w-full p-2 bg-white border border-gray-200 rounded-lg text-xs focus:ring-1 focus:ring-gray-900 focus:outline-none text-gray-900"
            />
          </div>

          <div>
            <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-1">
              Problem Title <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Derivative of e^(x^2) using Chain Rule"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full p-2 bg-white border border-gray-200 rounded-lg text-xs focus:ring-1 focus:ring-gray-900 focus:outline-none text-gray-900"
            />
          </div>

          <div>
            <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-1">
              Problem Statement / Instructions
            </label>
            <textarea
              rows={2}
              placeholder="e.g. Find the derivative dy/dx using appropriate differentiation rules."
              value={statement}
              onChange={(e) => setStatement(e.target.value)}
              className="w-full p-2 bg-white border border-gray-200 rounded-lg text-xs focus:ring-1 focus:ring-gray-900 focus:outline-none resize-none text-gray-900"
            />
          </div>

          <div>
            <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-1">
              LaTeX Equation / Math Expression <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              required
              placeholder="e.g. \\int x \\cos(x) dx  or  3x^2 - 12 = 0"
              value={latexFormula}
              onChange={(e) => setLatexFormula(e.target.value)}
              className="w-full p-2 bg-white border border-gray-200 rounded-lg text-xs font-serif italic focus:ring-1 focus:ring-gray-900 focus:outline-none text-gray-900"
            />
          </div>

          {/* Live Preview */}
          {latexFormula.trim() && (
            <div className="p-3 bg-gray-50 border border-dashed border-gray-300 rounded-lg">
              <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 block mb-1">
                Equation Preview:
              </span>
              <MathRenderer content={`$$${latexFormula}$$`} className="text-center font-serif italic text-sm text-gray-900" />
            </div>
          )}

          <div>
            <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-1">
              Key Concepts / Target Skills
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="e.g. Product Rule, Trigonometry"
                value={conceptInput}
                onChange={(e) => setConceptInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddConcept())}
                className="flex-1 p-2 bg-white border border-gray-200 rounded-lg text-xs focus:ring-1 focus:ring-gray-900 focus:outline-none text-gray-900"
              />
              <button
                type="button"
                onClick={handleAddConcept}
                className="px-3 py-2 bg-gray-100 text-gray-700 rounded-lg text-xs font-medium hover:bg-gray-200 border border-gray-200 transition-colors"
              >
                Add
              </button>
            </div>
            {keyConcepts.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mt-2">
                {keyConcepts.map((c, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center space-x-1 px-2 py-0.5 bg-blue-50 text-blue-700 text-[11px] font-medium rounded border border-blue-100"
                  >
                    <span>{c}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveConcept(i)}
                      className="text-blue-400 hover:text-blue-600"
                    >
                      &times;
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="pt-2 flex items-center justify-end space-x-3 border-t border-gray-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-gray-500 hover:text-gray-900 font-medium text-xs rounded-lg"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex items-center space-x-1.5 px-4 py-2 bg-gray-900 hover:bg-gray-800 text-white font-medium text-xs rounded-lg shadow-2xs transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Create & Assign Problem</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
