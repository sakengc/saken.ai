import React, { useState, useEffect } from 'react';
import { HeaderNav } from './components/HeaderNav';
import { StudentPortal } from './components/StudentPortal';
import { TeacherDashboard } from './components/TeacherDashboard';
import { CustomProblemModal } from './components/CustomProblemModal';
import { INITIAL_STUDENTS, SAMPLE_PROBLEMS, INITIAL_SESSIONS } from './data/sampleData';
import { Student, MathProblem, ChatSession } from './types';

export default function App() {
  const [activeView, setActiveView] = useState<'student' | 'teacher'>('student');

  // LocalStorage cached state with fallback to initial sample data
  const [students, setStudents] = useState<Student[]>(() => {
    const saved = localStorage.getItem('socrates_students');
    return saved ? JSON.parse(saved) : INITIAL_STUDENTS;
  });

  const [currentStudentId, setCurrentStudentId] = useState<string>(() => {
    return students.length > 0 ? students[0].id : 'std-1';
  });

  const [problems, setProblems] = useState<MathProblem[]>(() => {
    const saved = localStorage.getItem('socrates_problems');
    return saved ? JSON.parse(saved) : SAMPLE_PROBLEMS;
  });

  const [sessions, setSessions] = useState<ChatSession[]>(() => {
    const saved = localStorage.getItem('socrates_sessions');
    return saved ? JSON.parse(saved) : INITIAL_SESSIONS;
  });

  const [isCustomProblemModalOpen, setIsCustomProblemModalOpen] = useState(false);

  // Sync to LocalStorage on state updates
  useEffect(() => {
    localStorage.setItem('socrates_students', JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem('socrates_problems', JSON.stringify(problems));
  }, [problems]);

  useEffect(() => {
    localStorage.setItem('socrates_sessions', JSON.stringify(sessions));
  }, [sessions]);

  const currentStudent =
    students.find((s) => s.id === currentStudentId) || students[0] || INITIAL_STUDENTS[0];

  const handleSaveSession = (updatedSession: ChatSession) => {
    setSessions((prev) => {
      const idx = prev.findIndex((s) => s.id === updatedSession.id);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = updatedSession;
        return next;
      } else {
        return [updatedSession, ...prev];
      }
    });

    // Update student mastery score if solved
    if (updatedSession.status === 'solved') {
      setStudents((prev) =>
        prev.map((st) => {
          if (st.id === updatedSession.studentId) {
            const solvedCount = sessions.filter(
              (s) => s.studentId === st.id && s.status === 'solved'
            ).length;
            const newMastery = Math.min(100, Math.max(60, st.masteryScore + 3));
            return {
              ...st,
              completedProblemsCount: solvedCount + 1,
              masteryScore: newMastery,
              lastActive: 'Just now',
            };
          }
          return st;
        })
      );
    }
  };

  const handleAddProblem = (newProblem: MathProblem) => {
    setProblems((prev) => [newProblem, ...prev]);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-['Plus_Jakarta_Sans',sans-serif]">
      {/* Top Header */}
      <HeaderNav
        activeView={activeView}
        setActiveView={setActiveView}
        students={students}
        currentStudentId={currentStudentId}
        setCurrentStudentId={setCurrentStudentId}
        onOpenCustomProblemModal={() => setIsCustomProblemModalOpen(true)}
      />

      {/* Main Body */}
      <main className="flex-1 pb-12">
        {activeView === 'student' ? (
          <StudentPortal
            student={currentStudent}
            problems={problems}
            sessions={sessions}
            onSaveSession={handleSaveSession}
            onOpenCustomProblemModal={() => setIsCustomProblemModalOpen(true)}
          />
        ) : (
          <TeacherDashboard
            students={students}
            sessions={sessions}
            problems={problems}
            onSaveSession={handleSaveSession}
            onOpenCustomProblemModal={() => setIsCustomProblemModalOpen(true)}
          />
        )}
      </main>

      {/* Add Custom Problem Modal */}
      <CustomProblemModal
        isOpen={isCustomProblemModalOpen}
        onClose={() => setIsCustomProblemModalOpen(false)}
        onAddProblem={handleAddProblem}
      />
    </div>
  );
}
