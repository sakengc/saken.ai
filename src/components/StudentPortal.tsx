import React, { useState, useRef, useEffect } from 'react';
import {
  Send,
  Lightbulb,
  Sparkles,
  CheckCircle,
  HelpCircle,
  PenTool,
  BookOpen,
  ArrowRight,
  Flame,
  Clock,
  RotateCcw,
  Bot,
  User,
  Brain,
  Award
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { MathProblem, ChatSession, ChatMessage, Student, SubjectCategory } from '../types';
import { MathRenderer } from './MathRenderer';
import { MathToolbar } from './MathToolbar';
import { ScratchpadModal } from './ScratchpadModal';

interface StudentPortalProps {
  student: Student;
  problems: MathProblem[];
  sessions: ChatSession[];
  onSaveSession: (session: ChatSession) => void;
  onOpenCustomProblemModal: () => void;
}

export const StudentPortal: React.FC<StudentPortalProps> = ({
  student,
  problems,
  sessions,
  onSaveSession,
  onOpenCustomProblemModal,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | SubjectCategory>('all');
  const [activeProblem, setActiveProblem] = useState<MathProblem>(problems[0]);
  const [activeSession, setActiveSession] = useState<ChatSession | null>(null);
  const [studentInput, setStudentInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isScratchpadOpen, setIsScratchpadOpen] = useState(false);
  const chatBottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Find or initialize session for student + activeProblem
  useEffect(() => {
    const existing = sessions.find(
      (s) => s.studentId === student.id && s.problemId === activeProblem.id
    );

    if (existing) {
      setActiveSession(existing);
    } else {
      // Create new session
      const newSess: ChatSession = {
        id: `sess-${Date.now()}`,
        studentId: student.id,
        studentName: student.name,
        studentAvatar: student.avatar,
        problemId: activeProblem.id,
        problemTitle: activeProblem.title,
        category: activeProblem.category,
        topic: activeProblem.topic,
        latexFormula: activeProblem.latexFormula,
        status: 'active',
        startTime: new Date().toISOString(),
        lastActiveTime: new Date().toISOString(),
        messages: [
          {
            id: `m-init-${Date.now()}`,
            sessionId: `sess-${Date.now()}`,
            sender: 'tutor',
            text: `Hello ${student.name}! I'm your Socratic Math Tutor. Let's work through **${activeProblem.title}** together.\n\nProblem Equation: $$${activeProblem.latexFormula}$$\n\nTo begin, what is our goal or first logical step here?`,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          },
        ],
      };
      setActiveSession(newSess);
      onSaveSession(newSess);
    }
  }, [activeProblem.id, student.id]);

  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeSession?.messages, isLoading]);

  const filteredProblems = problems.filter((p) => {
    if (selectedCategory === 'all') return true;
    return p.category === selectedCategory;
  });

  const handleSendMessage = async (isHintRequest = false) => {
    if (!activeSession) return;
    const messageText = isHintRequest
      ? studentInput.trim() || 'I am stuck on this step. Can you give me a Socratic hint?'
      : studentInput.trim();

    if (!messageText) return;

    const userMessage: ChatMessage = {
      id: `m-user-${Date.now()}`,
      sessionId: activeSession.id,
      sender: 'student',
      text: messageText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isHint: isHintRequest,
    };

    const updatedMessages = [...activeSession.messages, userMessage];
    const updatedSession: ChatSession = {
      ...activeSession,
      messages: updatedMessages,
      lastActiveTime: new Date().toISOString(),
    };

    setActiveSession(updatedSession);
    onSaveSession(updatedSession);
    setStudentInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/tutor/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          problem: activeProblem,
          chatHistory: updatedMessages,
          studentMessage: messageText,
          studentName: student.name,
          isHintRequest,
        }),
      });

      const data = await response.json();

      const tutorMessage: ChatMessage = {
        id: `m-tutor-${Date.now()}`,
        sessionId: activeSession.id,
        sender: 'tutor',
        text: data.replyText || "Let's examine your line of reasoning. What operation comes next?",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        evaluation: {
          understandingLevel: data.understandingLevel || 'developing',
          misconceptionDetected: data.misconceptionDetected || undefined,
        },
      };

      const finalStatus = data.isSolved ? 'solved' : activeSession.status;

      if (data.isSolved && activeSession.status !== 'solved') {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
        });
      }

      const finalSession: ChatSession = {
        ...updatedSession,
        status: finalStatus,
        messages: [...updatedMessages, tutorMessage],
        lastActiveTime: new Date().toISOString(),
      };

      setActiveSession(finalSession);
      onSaveSession(finalSession);
    } catch (err) {
      console.error('Error fetching tutor response:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const insertSymbol = (latex: string) => {
    setStudentInput((prev) => `${prev} $${latex}$ `);
    inputRef.current?.focus();
  };

  const handleResetSession = () => {
    if (!activeSession) return;
    const resetSess: ChatSession = {
      ...activeSession,
      status: 'active',
      messages: [
        {
          id: `m-init-${Date.now()}`,
          sessionId: activeSession.id,
          sender: 'tutor',
          text: `Resetting our workspace! Let's approach **${activeProblem.title}** with fresh eyes.\n\nEquation: $$${activeProblem.latexFormula}$$\n\nWhat is our first step?`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ],
    };
    setActiveSession(resetSess);
    onSaveSession(resetSess);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Top Welcome & Student Progress Header */}
      <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center space-x-4">
          <img
            src={student.avatar}
            alt={student.name}
            className="w-12 h-12 rounded-full object-cover ring-1 ring-gray-200"
          />
          <div>
            <div className="flex items-center space-x-2">
              <h2 className="text-base font-semibold text-gray-900">Welcome, {student.name}</h2>
              <span className="bg-blue-50 text-blue-700 border border-blue-100 text-[11px] font-medium px-2.5 py-0.5 rounded-md">
                {student.gradeLevel}
              </span>
            </div>
            <p className="text-xs text-gray-500 mt-1 flex items-center space-x-3">
              <span className="flex items-center space-x-1">
                <Brain className="w-3.5 h-3.5 text-blue-600" />
                <span>Socratic Pedagogy Engine</span>
              </span>
              <span>•</span>
              <span className="flex items-center space-x-1">
                <Flame className="w-3.5 h-3.5 text-amber-500" />
                <span>Mastery Score: {student.masteryScore}%</span>
              </span>
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-3 w-full md:w-auto justify-end">
          <button
            onClick={() => setIsScratchpadOpen(true)}
            className="flex items-center space-x-2 bg-gray-900 hover:bg-gray-800 text-white px-4 py-2 rounded-lg text-xs font-medium transition-colors shadow-xs"
          >
            <PenTool className="w-3.5 h-3.5 text-blue-400" />
            <span>Open Math Scratchpad</span>
          </button>
        </div>
      </div>

      {/* Main Workspace Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Math Problems Library (4 Cols) */}
        <div className="lg:col-span-4 bg-white rounded-xl border border-gray-200 shadow-xs p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-gray-100 pb-3">
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-gray-400 flex items-center space-x-2">
              <BookOpen className="w-3.5 h-3.5 text-gray-700" />
              <span>Problem Bank</span>
            </h3>
            <button
              onClick={onOpenCustomProblemModal}
              className="text-xs font-medium text-blue-600 hover:underline"
            >
              + Custom
            </button>
          </div>

          {/* Subject Tabs */}
          <div className="flex bg-gray-100 p-1 rounded-lg text-xs">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`flex-1 py-1.5 font-medium rounded-md transition-colors ${
                selectedCategory === 'all'
                  ? 'bg-white text-gray-900 shadow-xs'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              All ({problems.length})
            </button>
            <button
              onClick={() => setSelectedCategory('algebra')}
              className={`flex-1 py-1.5 font-medium rounded-md transition-colors ${
                selectedCategory === 'algebra'
                  ? 'bg-white text-gray-900 shadow-xs'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Algebra
            </button>
            <button
              onClick={() => setSelectedCategory('calculus')}
              className={`flex-1 py-1.5 font-medium rounded-md transition-colors ${
                selectedCategory === 'calculus'
                  ? 'bg-white text-gray-900 shadow-xs'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Calculus
            </button>
          </div>

          {/* Problem Cards List */}
          <div className="space-y-2.5 max-h-[520px] overflow-y-auto pr-1">
            {filteredProblems.map((prob) => {
              const isSelected = activeProblem.id === prob.id;
              const probSess = sessions.find((s) => s.studentId === student.id && s.problemId === prob.id);
              const isSolved = probSess?.status === 'solved';

              return (
                <button
                  key={prob.id}
                  onClick={() => setActiveProblem(prob)}
                  className={`w-full text-left p-3.5 rounded-lg border transition-all ${
                    isSelected
                      ? 'bg-blue-50/90 border-blue-200 text-gray-900 shadow-2xs'
                      : 'bg-white hover:bg-gray-50 border-gray-200 text-gray-700'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-gray-100 text-gray-600">
                      {prob.category} • {prob.difficulty}
                    </span>
                    {isSolved && (
                      <span className="flex items-center space-x-1 text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100">
                        <CheckCircle className="w-3 h-3" />
                        <span>Solved</span>
                      </span>
                    )}
                  </div>

                  <h4 className="font-medium text-xs text-gray-900 line-clamp-1">
                    {prob.title}
                  </h4>

                  <div className="mt-1.5 text-xs text-gray-600 font-serif italic">
                    <MathRenderer content={`$${prob.latexFormula}$`} />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Column: Active Socratic Dialogue Chat (8 Cols) */}
        <div className="lg:col-span-8 bg-white rounded-xl border border-gray-200 shadow-sm flex flex-col min-h-[620px]">
          {/* Active Problem Header */}
          <div className="p-5 border-b border-gray-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center space-x-2 mb-1">
                <span className="text-[10px] font-bold uppercase tracking-widest text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-100">
                  {activeProblem.category} • {activeProblem.topic}
                </span>
                <span className="text-xs text-gray-400">Level: {activeProblem.difficulty}</span>
              </div>
              <h3 className="text-base font-semibold text-gray-900">{activeProblem.title}</h3>
              <p className="text-xs text-gray-500 mt-0.5">{activeProblem.statement}</p>
            </div>

            <div className="bg-gray-50 border border-dashed border-gray-300 px-4 py-2.5 rounded-lg text-center shrink-0">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">
                Target Equation
              </span>
              <MathRenderer content={`$$${activeProblem.latexFormula}$$`} className="text-base font-serif italic tracking-tight text-gray-900 mt-0.5" />
            </div>
          </div>

          {/* Socratic Chat Messages Container */}
          <div className="flex-1 p-5 overflow-y-auto space-y-5 max-h-[420px] bg-[#F9FAFB]">
            {activeSession?.messages.map((msg) => {
              const isTutor = msg.sender === 'tutor';
              const isSystem = msg.sender === 'system';

              if (isSystem) {
                return (
                  <div key={msg.id} className="text-center py-2">
                    <span className="text-xs text-gray-600 bg-gray-200/70 px-3 py-1 rounded-full font-medium">
                      {msg.text}
                    </span>
                  </div>
                );
              }

              return (
                <div
                  key={msg.id}
                  className={`flex items-start space-x-3 ${isTutor ? 'justify-start' : 'justify-end'}`}
                >
                  {isTutor && (
                    <div className="w-6 h-6 rounded-sm bg-gray-200 text-gray-700 flex items-center justify-center shrink-0 mt-1 font-serif italic text-xs font-bold">
                      S
                    </div>
                  )}

                  <div
                    className={`max-w-[85%] sm:max-w-[75%] rounded-2xl p-4 text-sm leading-relaxed ${
                      isTutor
                        ? 'bg-white text-gray-900 border border-gray-200 shadow-2xs'
                        : 'bg-blue-600 text-white shadow-2xs'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[11px] opacity-70 font-medium border-b pb-1 mb-2 border-current/10">
                      <span>{isTutor ? 'Socratic Tutor' : student.name}</span>
                      <span>{msg.timestamp}</span>
                    </div>

                    <MathRenderer content={msg.text} className={isTutor ? 'text-gray-900' : 'text-white'} />

                    {msg.isHint && (
                      <div className="mt-2 text-xs bg-amber-500/20 text-amber-900 px-2.5 py-1 rounded-md font-medium border border-amber-300 flex items-center space-x-1.5">
                        <Lightbulb className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                        <span>Socratic Guidance Requested</span>
                      </div>
                    )}
                  </div>

                  {!isTutor && (
                    <div className="w-6 h-6 rounded-full bg-blue-100 shrink-0 mt-1 flex items-center justify-center text-blue-700 text-xs font-bold">
                      {student.name.charAt(0)}
                    </div>
                  )}
                </div>
              );
            })}

            {isLoading && (
              <div className="flex items-center space-x-3 text-gray-500 text-xs py-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                <span className="font-medium text-blue-700">AI Socratic Tutor is thinking...</span>
              </div>
            )}

            <div ref={chatBottomRef} />
          </div>

          {/* Solved Banner */}
          {activeSession?.status === 'solved' && (
            <div className="p-4 bg-emerald-50 border-t border-emerald-200 text-emerald-900 flex items-center justify-between px-6">
              <div className="flex items-center space-x-3">
                <Award className="w-5 h-5 text-emerald-600" />
                <div>
                  <h4 className="font-semibold text-xs">Problem Solved Step-by-Step!</h4>
                  <p className="text-[11px] text-emerald-700">Excellent logical reasoning throughout.</p>
                </div>
              </div>
              <button
                onClick={handleResetSession}
                className="flex items-center space-x-1 bg-emerald-700 hover:bg-emerald-800 text-white text-xs px-3 py-1.5 rounded-md font-medium transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Practice Again</span>
              </button>
            </div>
          )}

          {/* Input & Math Shortcuts Panel */}
          <div className="p-4 bg-white border-t border-gray-200 rounded-b-xl space-y-3">
            <MathToolbar onInsertSymbol={insertSymbol} />

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleSendMessage(true)}
                disabled={isLoading}
                className="flex items-center space-x-1.5 px-3 py-2 bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 rounded-lg text-xs font-medium shrink-0 transition-colors disabled:opacity-50"
                title="Get a Socratic hint"
              >
                <Lightbulb className="w-3.5 h-3.5 text-amber-600" />
                <span className="hidden sm:inline">Ask Guiding Hint</span>
              </button>

              <input
                ref={inputRef}
                type="text"
                value={studentInput}
                onChange={(e) => setStudentInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && !isLoading && handleSendMessage(false)}
                placeholder="Ask a guiding question or share your step..."
                disabled={isLoading}
                className="flex-1 p-2.5 bg-white border border-gray-200 rounded-lg text-sm focus:ring-1 focus:ring-gray-900 focus:outline-none text-gray-900 placeholder-gray-400"
              />

              <button
                type="button"
                onClick={() => handleSendMessage(false)}
                disabled={isLoading || !studentInput.trim()}
                className="px-4 py-2.5 bg-gray-900 hover:bg-gray-800 disabled:bg-gray-300 text-white rounded-lg text-xs font-medium transition-colors shrink-0 flex items-center space-x-1"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Send</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Scratchpad Modal */}
      <ScratchpadModal
        isOpen={isScratchpadOpen}
        onClose={() => setIsScratchpadOpen(false)}
        topic={activeProblem.topic}
      />
    </div>
  );
};
