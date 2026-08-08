import React from 'react';
import { GraduationCap, Users, PlusCircle, BookOpen } from 'lucide-react';
import { Student } from '../types';

interface HeaderNavProps {
  activeView: 'student' | 'teacher';
  setActiveView: (view: 'student' | 'teacher') => void;
  students: Student[];
  currentStudentId: string;
  setCurrentStudentId: (id: string) => void;
  onOpenCustomProblemModal: () => void;
}

export const HeaderNav: React.FC<HeaderNavProps> = ({
  activeView,
  setActiveView,
  students,
  currentStudentId,
  setCurrentStudentId,
  onOpenCustomProblemModal,
}) => {
  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 sm:px-8 sticky top-0 z-30">
      {/* Brand Identity */}
      <div className="flex items-center space-x-3">
        <div className="w-8 h-8 bg-gray-900 rounded-full flex items-center justify-center text-white text-xs font-serif italic font-bold">
          S
        </div>
        <div>
          <h2 className="text-sm font-semibold tracking-tight text-gray-900 flex items-center space-x-2">
            <span>Socratic Tutor</span>
            <span className="text-xs font-normal text-gray-400 hidden sm:inline">| Math Pedagogy</span>
          </h2>
        </div>
      </div>

      {/* View Switcher Tabs */}
      <div className="flex items-center space-x-2 bg-gray-100 p-1 rounded-lg border border-gray-200">
        <button
          onClick={() => setActiveView('student')}
          className={`flex items-center space-x-2 px-3 sm:px-4 py-1.5 rounded-md text-xs font-medium transition-colors ${
            activeView === 'student'
              ? 'bg-white text-gray-900 shadow-xs border border-gray-200 font-semibold'
              : 'text-gray-600 hover:text-gray-900 hover:bg-gray-200/60'
          }`}
        >
          <GraduationCap className="w-3.5 h-3.5 text-blue-600" />
          <span>Student Portal</span>
        </button>

        <button
          onClick={() => setActiveView('teacher')}
          className={`flex items-center space-x-2 px-3 sm:px-4 py-1.5 rounded-md text-xs font-medium transition-colors ${
            activeView === 'teacher'
              ? 'bg-gray-900 text-white shadow-xs font-semibold'
              : 'text-gray-600 hover:text-gray-900 hover:bg-gray-200/60'
          }`}
        >
          <Users className="w-3.5 h-3.5" />
          <span>Teacher Dashboard</span>
          <span className="bg-blue-500/20 text-blue-300 text-[10px] font-bold px-1.5 py-0.2 rounded">
            Logs
          </span>
        </button>
      </div>

      {/* User Context & Action Button */}
      <div className="flex items-center space-x-3">
        {activeView === 'student' ? (
          <div className="flex items-center space-x-2 bg-gray-50 border border-gray-200 px-3 py-1.5 rounded-lg text-xs">
            <span className="text-gray-400 hidden sm:inline text-[11px] uppercase font-bold tracking-wider">Student:</span>
            <select
              value={currentStudentId}
              onChange={(e) => setCurrentStudentId(e.target.value)}
              className="bg-transparent font-medium text-gray-800 focus:outline-none cursor-pointer"
            >
              {students.map((s) => (
                <option key={s.id} value={s.id} className="bg-white text-gray-900">
                  {s.name} ({s.gradeLevel.split(' ')[0]})
                </option>
              ))}
            </select>
          </div>
        ) : (
          <div className="hidden sm:flex items-center space-x-2 bg-blue-50 border border-blue-100 text-blue-700 px-3 py-1.5 rounded-lg text-xs font-medium">
            <BookOpen className="w-3.5 h-3.5 text-blue-600" />
            <span>Calculus & Algebra Section</span>
          </div>
        )}

        <button
          onClick={onOpenCustomProblemModal}
          className="py-1.5 px-3.5 bg-gray-900 text-white text-xs rounded-md font-medium hover:bg-gray-800 transition-colors flex items-center space-x-1.5 shadow-xs"
        >
          <PlusCircle className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Add Problem</span>
        </button>
      </div>
    </header>
  );
};
