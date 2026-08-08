import React, { useState } from 'react';
import {
  Users,
  MessageSquare,
  Sparkles,
  Search,
  Filter,
  CheckCircle,
  AlertTriangle,
  Clock,
  Award,
  BookOpen,
  Send,
  FileText,
  TrendingUp,
  Brain,
  ChevronRight,
  UserCheck,
  PlusCircle,
  BarChart3,
  Lightbulb
} from 'lucide-react';
import { Student, ChatSession, MathProblem, SubjectCategory } from '../types';
import { MathRenderer } from './MathRenderer';

interface TeacherDashboardProps {
  students: Student[];
  sessions: ChatSession[];
  problems: MathProblem[];
  onSaveSession: (session: ChatSession) => void;
  onOpenCustomProblemModal: () => void;
}

export const TeacherDashboard: React.FC<TeacherDashboardProps> = ({
  students,
  sessions,
  problems,
  onSaveSession,
  onOpenCustomProblemModal,
}) => {
  const [activeTab, setActiveTab] = useState<'logs' | 'roster' | 'problems'>('logs');
  const [selectedStudentFilter, setSelectedStudentFilter] = useState<string>('all');
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<string>('all');
  const [selectedStatusFilter, setSelectedStatusFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Selected session for viewing details
  const [selectedSessionId, setSelectedSessionId] = useState<string>(
    sessions.length > 0 ? sessions[0].id : ''
  );

  const [teacherNoteInput, setTeacherNoteInput] = useState('');
  const [teacherMessageInput, setTeacherMessageInput] = useState('');
  const [isAnalyzingSession, setIsAnalyzingSession] = useState(false);

  // Filtered Sessions
  const filteredSessions = sessions.filter((s) => {
    if (selectedStudentFilter !== 'all' && s.studentId !== selectedStudentFilter) return false;
    if (selectedCategoryFilter !== 'all' && s.category !== selectedCategoryFilter) return false;
    if (selectedStatusFilter !== 'all' && s.status !== selectedStatusFilter) return false;

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = s.studentName.toLowerCase().includes(q);
      const matchTopic = s.topic.toLowerCase().includes(q);
      const matchTitle = s.problemTitle.toLowerCase().includes(q);
      return matchName || matchTopic || matchTitle;
    }
    return true;
  });

  const selectedSession = sessions.find((s) => s.id === selectedSessionId) || sessions[0];

  const handleSaveTeacherNotes = () => {
    if (!selectedSession) return;
    const updated: ChatSession = {
      ...selectedSession,
      teacherNotes: teacherNoteInput.trim(),
    };
    onSaveSession(updated);
    setTeacherNoteInput('');
  };

  const handleSendTeacherMessageToLog = () => {
    if (!selectedSession || !teacherMessageInput.trim()) return;

    const teacherMsg = {
      id: `m-teacher-${Date.now()}`,
      sessionId: selectedSession.id,
      sender: 'system' as const,
      text: `🍎 [TEACHER NOTE]: ${teacherMessageInput.trim()}`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    const updated: ChatSession = {
      ...selectedSession,
      messages: [...selectedSession.messages, teacherMsg],
    };

    onSaveSession(updated);
    setTeacherMessageInput('');
  };

  const handleGenerateAISummary = async () => {
    if (!selectedSession) return;
    setIsAnalyzingSession(true);

    try {
      const response = await fetch('/api/teacher/analyze-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ session: selectedSession }),
      });

      const summaryData = await response.json();

      const updated: ChatSession = {
        ...selectedSession,
        aiTeacherSummary: summaryData,
      };

      onSaveSession(updated);
    } catch (err) {
      console.error('Error analyzing session:', err);
    } finally {
      setIsAnalyzingSession(false);
    }
  };

  // Class Stats Metrics
  const totalSessionsCount = sessions.length;
  const solvedCount = sessions.filter((s) => s.status === 'solved').length;
  const stuckCount = sessions.filter((s) => s.status === 'stuck').length;
  const avgClassMastery = Math.round(
    students.reduce((acc, curr) => acc + curr.masteryScore, 0) / (students.length || 1)
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Top Teacher Stats Bar */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 bg-white border border-gray-200 rounded-xl shadow-2xs flex items-center space-x-3">
          <div className="w-9 h-9 rounded-lg bg-gray-100 text-gray-800 flex items-center justify-center">
            <Users className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Total Roster</span>
            <span className="text-base font-semibold text-gray-900">
              {students.length} Students
            </span>
          </div>
        </div>

        <div className="p-4 bg-white border border-gray-200 rounded-xl shadow-2xs flex items-center space-x-3">
          <div className="w-9 h-9 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center border border-blue-100">
            <MessageSquare className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Active Transcripts</span>
            <span className="text-base font-semibold text-gray-900">
              {totalSessionsCount} Sessions
            </span>
          </div>
        </div>

        <div className="p-4 bg-white border border-gray-200 rounded-xl shadow-2xs flex items-center space-x-3">
          <div className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center border border-emerald-100">
            <TrendingUp className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Avg Class Score</span>
            <span className="text-base font-semibold text-gray-900">
              {avgClassMastery}% Mastery
            </span>
          </div>
        </div>

        <div className="p-4 bg-white border border-gray-200 rounded-xl shadow-2xs flex items-center space-x-3">
          <div className="w-9 h-9 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center border border-amber-100">
            <AlertTriangle className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Intervention Alerts</span>
            <span className="text-base font-semibold text-gray-900">
              {stuckCount} Logs Stuck
            </span>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex border-b border-gray-200 space-x-6 text-xs font-semibold">
        <button
          onClick={() => setActiveTab('logs')}
          className={`pb-3 flex items-center space-x-2 border-b-2 transition-colors ${
            activeTab === 'logs'
              ? 'border-gray-900 text-gray-900'
              : 'border-transparent text-gray-500 hover:text-gray-800'
          }`}
        >
          <MessageSquare className="w-3.5 h-3.5" />
          <span>Student Chat Logs Review</span>
          <span className="bg-gray-100 text-gray-800 text-[10px] px-2 py-0.5 rounded-full font-bold">
            {sessions.length}
          </span>
        </button>

        <button
          onClick={() => setActiveTab('roster')}
          className={`pb-3 flex items-center space-x-2 border-b-2 transition-colors ${
            activeTab === 'roster'
              ? 'border-gray-900 text-gray-900'
              : 'border-transparent text-gray-500 hover:text-gray-800'
          }`}
        >
          <Users className="w-3.5 h-3.5" />
          <span>Student Progress Roster</span>
        </button>

        <button
          onClick={() => setActiveTab('problems')}
          className={`pb-3 flex items-center space-x-2 border-b-2 transition-colors ${
            activeTab === 'problems'
              ? 'border-gray-900 text-gray-900'
              : 'border-transparent text-gray-500 hover:text-gray-800'
          }`}
        >
          <BookOpen className="w-3.5 h-3.5" />
          <span>Math Problem Bank ({problems.length})</span>
        </button>
      </div>

      {/* TAB 1: STUDENT CHAT LOGS REVIEW */}
      {activeTab === 'logs' && (
        <div className="space-y-4">
          {/* Filters Bar */}
          <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-2xs flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center space-x-2 flex-1 min-w-[220px]">
              <Search className="w-3.5 h-3.5 text-gray-400" />
              <input
                type="text"
                placeholder="Filter logs by student name, topic, or problem..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 rounded-lg text-xs p-2 focus:outline-none focus:ring-1 focus:ring-gray-900 text-gray-800"
              />
            </div>

            <div className="flex items-center space-x-3 text-xs">
              <div className="flex items-center space-x-1">
                <span className="text-gray-400 font-bold uppercase text-[10px] tracking-wider">Student:</span>
                <select
                  value={selectedStudentFilter}
                  onChange={(e) => setSelectedStudentFilter(e.target.value)}
                  className="bg-gray-50 text-gray-800 p-1.5 rounded-md border border-gray-200 focus:outline-none text-xs"
                >
                  <option value="all">All Students</option>
                  {students.map((st) => (
                    <option key={st.id} value={st.id}>
                      {st.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center space-x-1">
                <span className="text-gray-400 font-bold uppercase text-[10px] tracking-wider">Subject:</span>
                <select
                  value={selectedCategoryFilter}
                  onChange={(e) => setSelectedCategoryFilter(e.target.value)}
                  className="bg-gray-50 text-gray-800 p-1.5 rounded-md border border-gray-200 focus:outline-none text-xs"
                >
                  <option value="all">All Subjects</option>
                  <option value="algebra">Algebra</option>
                  <option value="calculus">Calculus</option>
                </select>
              </div>

              <div className="flex items-center space-x-1">
                <span className="text-gray-400 font-bold uppercase text-[10px] tracking-wider">Status:</span>
                <select
                  value={selectedStatusFilter}
                  onChange={(e) => setSelectedStatusFilter(e.target.value)}
                  className="bg-gray-50 text-gray-800 p-1.5 rounded-md border border-gray-200 focus:outline-none text-xs"
                >
                  <option value="all">All Statuses</option>
                  <option value="solved">Solved</option>
                  <option value="active">Active</option>
                  <option value="stuck">Stuck / Needs Help</option>
                </select>
              </div>
            </div>
          </div>

          {/* Chat Logs Two-Column Viewer */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Column: Chat Log Transcripts Roster (4 Cols) */}
            <div className="lg:col-span-4 bg-white rounded-xl border border-gray-200 shadow-2xs p-4 space-y-2.5 max-h-[680px] overflow-y-auto">
              <h4 className="text-[10px] font-bold uppercase tracking-widest text-gray-400 px-1 mb-2">
                Active Sessions ({filteredSessions.length})
              </h4>

              {filteredSessions.length === 0 ? (
                <div className="text-center py-8 text-gray-400 text-xs">No chat logs match your filters.</div>
              ) : (
                filteredSessions.map((sess) => {
                  const isSelected = selectedSession?.id === sess.id;
                  const isSolved = sess.status === 'solved';
                  const isStuck = sess.status === 'stuck';

                  return (
                    <button
                      key={sess.id}
                      onClick={() => setSelectedSessionId(sess.id)}
                      className={`w-full text-left p-3 rounded-lg border transition-all flex items-center justify-between ${
                        isSelected
                          ? 'bg-blue-50 border-blue-200 shadow-2xs'
                          : 'bg-white hover:bg-gray-50 border-gray-200'
                      }`}
                    >
                      <div className="space-y-1">
                        <div className="flex items-center space-x-2">
                          <span className="text-xs font-semibold text-gray-900">{sess.studentName}</span>
                          <span className="text-[10px] font-bold uppercase text-gray-400">• {sess.category}</span>
                        </div>
                        <p className="text-xs text-gray-500 line-clamp-1">{sess.problemTitle}</p>
                      </div>

                      <div className="flex items-center space-x-2">
                        {isSolved && <span className="w-2 h-2 bg-emerald-400 rounded-full" title="Solved"></span>}
                        {isStuck && <span className="w-2 h-2 bg-amber-400 rounded-full" title="Stuck"></span>}
                        {!isSolved && !isStuck && <span className="w-2 h-2 bg-blue-400 rounded-full" title="Active"></span>}
                      </div>
                    </button>
                  );
                })
              )}
            </div>

            {/* Right Column: Detailed Transcript & Teacher Review Panel (8 Cols) */}
            {selectedSession ? (
              <div className="lg:col-span-8 bg-white rounded-xl border border-gray-200 shadow-sm flex flex-col min-h-[680px]">
                {/* Transcript Header */}
                <div className="p-5 border-b border-gray-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-full bg-gray-900 text-white flex items-center justify-center font-bold text-sm">
                      {selectedSession.studentName.charAt(0)}
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <h3 className="text-base font-semibold text-gray-900">
                          Socratic Session: <span className="text-gray-500">{selectedSession.studentName}</span>
                        </h3>
                      </div>
                      <p className="text-xs text-gray-400 mt-0.5">
                        Topic: <span className="text-gray-700 font-medium">{selectedSession.topic}</span> — {selectedSession.problemTitle}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={handleGenerateAISummary}
                    disabled={isAnalyzingSession}
                    className="flex items-center space-x-1.5 bg-gray-900 hover:bg-gray-800 text-white px-3.5 py-2 rounded-lg text-xs font-medium shadow-2xs transition-colors disabled:opacity-50"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                    <span>{isAnalyzingSession ? 'Analyzing...' : 'Pedagogy AI Report'}</span>
                  </button>
                </div>

                {/* AI Pedagogy Diagnostic Card (if generated) */}
                {selectedSession.aiTeacherSummary && (
                  <div className="p-4 bg-gray-900 text-white border-b border-gray-800 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 flex items-center space-x-1.5">
                        <Brain className="w-3.5 h-3.5 text-blue-400" />
                        <span>AI Diagnostic Summary</span>
                      </span>
                      <span className="text-xs font-medium bg-gray-800 px-2.5 py-0.5 rounded text-gray-200 border border-gray-700">
                        Mastery Score: {selectedSession.aiTeacherSummary.masteryScore}%
                      </span>
                    </div>

                    <p className="text-xs text-gray-300 leading-relaxed italic">
                      "{selectedSession.aiTeacherSummary.keyTakeaways}"
                    </p>

                    {selectedSession.aiTeacherSummary.misconceptions.length > 0 && (
                      <div className="pt-1">
                        <span className="text-[10px] font-bold uppercase text-amber-400 block">Identified Misconceptions:</span>
                        <ul className="list-disc list-inside text-xs text-amber-200/90 pl-1">
                          {selectedSession.aiTeacherSummary.misconceptions.map((m, i) => (
                            <li key={i}>{m}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}

                {/* Chat Log Transcript Messages */}
                <div className="flex-1 p-5 overflow-y-auto space-y-4 max-h-[380px] bg-[#F9FAFB]">
                  {selectedSession.messages.map((msg) => {
                    const isTutor = msg.sender === 'tutor';
                    const isSystem = msg.sender === 'system';

                    if (isSystem) {
                      return (
                        <div key={msg.id} className="text-center py-2">
                          <span className="text-xs text-gray-600 bg-gray-200 px-3 py-1 rounded-full font-medium">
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
                          className={`max-w-[80%] rounded-2xl p-3.5 space-y-1 text-xs leading-relaxed ${
                            isTutor
                              ? 'bg-white text-gray-900 border border-gray-200 shadow-2xs'
                              : 'bg-blue-600 text-white shadow-2xs'
                          }`}
                        >
                          <div className="flex items-center justify-between text-[10px] opacity-70 font-medium border-b pb-1 mb-1 border-current/10">
                            <span>{isTutor ? 'Socrates AI' : selectedSession.studentName}</span>
                            <span>{msg.timestamp}</span>
                          </div>

                          <MathRenderer content={msg.text} className={isTutor ? 'text-gray-900' : 'text-white'} />

                          {msg.evaluation?.misconceptionDetected && (
                            <div className="mt-1.5 text-[10px] bg-amber-500/20 text-amber-900 px-2 py-0.5 rounded font-medium border border-amber-300">
                              ⚠️ Misconception: {msg.evaluation.misconceptionDetected}
                            </div>
                          )}
                        </div>

                        {!isTutor && (
                          <div className="w-6 h-6 rounded-full bg-blue-100 shrink-0 mt-1 flex items-center justify-center text-blue-700 text-xs font-bold">
                            {selectedSession.studentName.charAt(0)}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Teacher Interaction & Notes Panel */}
                <div className="p-4 bg-white border-t border-gray-200 rounded-b-xl space-y-3">
                  {/* Send Teacher Note to Student Chat Log */}
                  <div className="flex items-center space-x-2">
                    <input
                      type="text"
                      placeholder="Insert teacher message into log..."
                      value={teacherMessageInput}
                      onChange={(e) => setTeacherMessageInput(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleSendTeacherMessageToLog()}
                      className="flex-1 p-2 bg-white border border-gray-200 rounded-lg text-xs focus:ring-1 focus:ring-gray-900 focus:outline-none text-gray-900"
                    />
                    <button
                      onClick={handleSendTeacherMessageToLog}
                      disabled={!teacherMessageInput.trim()}
                      className="px-3.5 py-2 bg-gray-900 hover:bg-gray-800 disabled:bg-gray-300 text-white rounded-lg text-xs font-medium transition-colors shrink-0 flex items-center space-x-1"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Post Note</span>
                    </button>
                  </div>

                  {/* Persistent Teacher Private Notes */}
                  {selectedSession.teacherNotes && (
                    <div className="p-3 bg-gray-900 text-white rounded-lg text-xs space-y-1">
                      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Teacher Note</span>
                      <p className="opacity-90 italic">{selectedSession.teacherNotes}</p>
                    </div>
                  )}

                  <div className="flex items-center space-x-2">
                    <input
                      type="text"
                      placeholder="Private teacher review notes (e.g. Struggles with inner function in chain rule)..."
                      value={teacherNoteInput}
                      onChange={(e) => setTeacherNoteInput(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleSaveTeacherNotes()}
                      className="flex-1 p-2 bg-white border border-gray-200 rounded-lg text-xs focus:ring-1 focus:ring-gray-900 focus:outline-none text-gray-900"
                    />
                    <button
                      onClick={handleSaveTeacherNotes}
                      className="px-3.5 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-lg text-xs font-medium transition-colors shrink-0 border border-gray-200"
                    >
                      Save Private Note
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="lg:col-span-8 bg-white rounded-xl border border-gray-200 p-8 text-center text-gray-400 text-xs">
                Select a student chat log from the roster to inspect transcript.
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: STUDENT PROGRESS ROSTER */}
      {activeTab === 'roster' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {students.map((st) => {
            const studentSessions = sessions.filter((s) => s.studentId === st.id);
            const solved = studentSessions.filter((s) => s.status === 'solved').length;

            return (
              <div
                key={st.id}
                className="bg-white border border-gray-200 rounded-xl p-6 shadow-2xs space-y-4"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <img
                      src={st.avatar}
                      alt={st.name}
                      className="w-10 h-10 rounded-full object-cover ring-1 ring-gray-200"
                    />
                    <div>
                      <h4 className="font-semibold text-sm text-gray-900">
                        {st.name}
                      </h4>
                      <p className="text-xs text-gray-400">{st.gradeLevel}</p>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="text-lg font-bold text-gray-900">
                      {st.masteryScore}%
                    </span>
                    <span className="text-[10px] text-gray-400 block font-bold uppercase tracking-wider">Mastery</span>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs text-gray-600 font-medium">
                    <span>Conceptual Grip</span>
                    <span>{solved} / {studentSessions.length} Solved</span>
                  </div>
                  <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
                    <div
                      className="bg-blue-600 h-full rounded-full"
                      style={{ width: `${st.masteryScore}%` }}
                    />
                  </div>
                </div>

                {/* Strengths & Struggles */}
                <div className="grid grid-cols-2 gap-3 text-xs pt-1">
                  <div className="p-3 bg-gray-50 rounded-lg border border-gray-100">
                    <span className="font-bold text-[10px] uppercase tracking-wider text-emerald-800 block mb-1">
                      Strengths:
                    </span>
                    <ul className="list-disc list-inside text-[11px] text-gray-700 space-y-0.5">
                      {st.strengths.map((s, i) => (
                        <li key={i}>{s}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-3 bg-gray-50 rounded-lg border border-gray-100">
                    <span className="font-bold text-[10px] uppercase tracking-wider text-amber-800 block mb-1">
                      Focus Areas:
                    </span>
                    <ul className="list-disc list-inside text-[11px] text-gray-700 space-y-0.5">
                      {st.struggles.map((s, i) => (
                        <li key={i}>{s}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Action button to view logs */}
                <div className="pt-2 flex items-center justify-between border-t border-gray-100 text-xs">
                  <span className="text-gray-400">Active: {st.lastActive}</span>
                  <button
                    onClick={() => {
                      setSelectedStudentFilter(st.id);
                      setActiveTab('logs');
                    }}
                    className="flex items-center space-x-1 text-blue-600 font-semibold hover:underline"
                  >
                    <span>View {st.name}'s Logs</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* TAB 3: MATH PROBLEM BANK */}
      {activeTab === 'problems' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold text-gray-900">
              Curated Algebra & Calculus Problem Bank
            </h3>
            <button
              onClick={onOpenCustomProblemModal}
              className="flex items-center space-x-1.5 px-3.5 py-2 bg-gray-900 hover:bg-gray-800 text-white rounded-lg text-xs font-medium transition-colors shadow-2xs"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              <span>Create Custom Problem</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {problems.map((p) => (
              <div
                key={p.id}
                className="bg-white border border-gray-200 rounded-xl p-5 shadow-2xs space-y-3 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-100">
                      {p.category} • {p.difficulty}
                    </span>
                    <span className="text-xs text-gray-400 font-medium">{p.topic}</span>
                  </div>

                  <h4 className="font-semibold text-sm text-gray-900">{p.title}</h4>
                  <p className="text-xs text-gray-500 mt-1 line-clamp-2">{p.statement}</p>

                  <div className="my-3 p-3 bg-gray-50 rounded-lg border border-dashed border-gray-300 text-center font-serif italic text-base">
                    <MathRenderer content={`$$${p.latexFormula}$$`} />
                  </div>
                </div>

                <div className="pt-2 border-t border-gray-100 flex flex-wrap gap-1">
                  {p.keyConcepts.map((kc, idx) => (
                    <span key={idx} className="text-[10px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded">
                      #{kc}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
