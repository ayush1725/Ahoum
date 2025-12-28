"use client";
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import api from '../api';

// Icons for consistent UI branding
const PlusIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>;
const VideoIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>;
const CalendarIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>;

export default function CreatorDashboard() {
  const [sessions, setSessions] = useState<any[]>([]);
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusMessage, setStatusMessage] = useState({ text: '', type: '' });
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      // Mock data for UI development
      const mockSessions = [
        { id: 1, title: 'React Basics', description: 'Intro to React for beginners. Master the fundamentals of state and props.' },
        { id: 2, title: 'Advanced Next.js', description: 'Deep dive into App Router, Server Actions, and Parallel Routes.' },
      ];
      const mockBookings = [
        { id: 1, sessionTitle: 'React Basics', userName: 'Alice', date: '2025-12-28' },
        { id: 2, sessionTitle: 'Advanced Next.js', userName: 'Bob', date: '2026-01-05' },
      ];
      setTimeout(() => {
        setSessions(mockSessions);
        setBookings(mockBookings);
        setLoading(false);
      }, 500);
    };
    fetchData();
  }, []);

  const showStatus = (text: string, type: 'success' | 'error') => {
    setStatusMessage({ text, type });
    setTimeout(() => setStatusMessage({ text: '', type: '' }), 4000);
  };

  // TODO: Replace with backend integration
  const handleCreate = async () => {
    if (!title || !description) return;
    setCreating(true);
    try {
      // Simulate backend session creation
      setTimeout(() => {
        setSessions(prev => [
          ...prev,
          { id: Date.now(), title, description }
        ]);
        setTitle('');
        setDescription('');
        showStatus('Session created successfully! (mock)', 'success');
        setCreating(false);
      }, 500);
    } catch {
      showStatus('Failed to create session.', 'error');
      setCreating(false);
    }
  };

  // TODO: Replace with backend integration
  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this session?")) return;
    // Simulate backend delete
    setSessions(sessions.filter(s => s.id !== id));
    showStatus('Session deleted. (mock)', 'success');
  };

  if (loading) return (
    <div className="flex items-center justify-center min-h-screen bg-[#f8fafc]">
      <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600"></div>
    </div>
  );

  return (
    <main className="min-h-screen bg-[#f8fafc] pb-20">
      {/* Dynamic Header Section */}
      <div className="h-64 bg-gradient-to-r from-blue-600 to-indigo-700 w-full pt-12 px-4">
        <div className="max-w-5xl mx-auto flex justify-between items-end text-white">
          <div className="text-left">
            <h1 className="text-4xl font-black tracking-tight">Creator Dashboard</h1>
            <p className="text-blue-100 mt-2 text-lg font-medium opacity-90">Scale your mentorship and manage your schedule.</p>
          </div>
          <div className="hidden md:block bg-white/10 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/20">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-200">Active Sessions</span>
            <div className="text-2xl font-black">{sessions.length}</div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 -mt-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Creation Section */}
          <section className="lg:col-span-1">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-[2rem] shadow-xl shadow-blue-900/5 p-8 border border-white sticky top-8">
              <h2 className="text-2xl font-black text-gray-900 mb-6 tracking-tight">New Session</h2>
              <div className="space-y-5">
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 ml-1">Session Title</label>
                  <input 
                    className="w-full border-2 border-gray-50 p-4 rounded-2xl focus:border-blue-500 bg-gray-50/50 outline-none text-black font-semibold transition-all" 
                    value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g. Mastering React" 
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 ml-1">Learning Outcomes</label>
                  <textarea 
                    className="w-full border-2 border-gray-50 p-4 rounded-2xl focus:border-blue-500 bg-gray-50/50 outline-none h-40 resize-none text-black font-semibold transition-all" 
                    value={description} onChange={e => setDescription(e.target.value)} placeholder="What will students learn?" 
                  />
                </div>
                <button 
                  className="w-full bg-blue-600 text-white font-black py-4 rounded-2xl shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all active:scale-95 disabled:opacity-50 flex items-center justify-center text-lg" 
                  onClick={handleCreate} disabled={creating}
                >
                  {creating ? 'Creating...' : <><PlusIcon /> Create Session</>}
                </button>
              </div>
            </motion.div>
          </section>

          {/* Management Feed Section */}
          <div className="lg:col-span-2 space-y-10">
            
            {/* My Sessions List */}
            <section>
              <h2 className="text-2xl font-black text-gray-900 mb-6 px-2 tracking-tight">My Sessions</h2>
              <div className="grid gap-4">
                <AnimatePresence mode="popLayout">
                  {sessions.map((s, index) => (
                    <motion.div 
                      key={s.id} 
                      initial={{ opacity: 0, x: 20 }} 
                      animate={{ opacity: 1, x: 0 }} 
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ delay: index * 0.05 }}
                      className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center justify-between group hover:shadow-md transition-all"
                    >
                      <div className="flex items-start gap-5">
                        <div className="p-4 bg-blue-50 rounded-2xl text-blue-500 shadow-inner group-hover:bg-blue-600 group-hover:text-white transition-colors"><VideoIcon /></div>
                        <div>
                          <div className="font-bold text-xl text-gray-900 tracking-tight group-hover:text-blue-600 transition-colors">{s.title}</div>
                          <p className="text-gray-500 mt-1 font-medium leading-relaxed line-clamp-1">{s.description}</p>
                        </div>
                      </div>
                      <button 
                        onClick={() => handleDelete(s.id)} 
                        className="p-3 opacity-0 group-hover:opacity-100 hover:bg-red-50 text-red-500 rounded-2xl transition-all"
                        title="Delete Session"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                      </button>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </section>

            {/* Student Bookings List */}
            <section>
              <h2 className="text-2xl font-black text-gray-900 mb-6 px-2 tracking-tight">Upcoming Student Bookings</h2>
              <div className="bg-white rounded-[2rem] shadow-sm border border-gray-100 overflow-hidden">
                <ul className="divide-y divide-gray-50">
                  {bookings.map((b) => (
                    <li key={b.id} className="p-6 hover:bg-gray-50/50 transition-colors flex items-center justify-between group">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-black text-lg">
                          {b.userName.charAt(0)}
                        </div>
                        <div>
                          <div className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors">{b.sessionTitle}</div>
                          <div className="text-gray-500 text-sm font-semibold">Student: {b.userName}</div>
                        </div>
                      </div>
                      <div className="flex items-center text-gray-500 font-bold text-sm bg-gray-50 px-4 py-2 rounded-xl border border-gray-100 group-hover:bg-blue-50 group-hover:text-blue-600 group-hover:border-blue-100 transition-all">
                        <CalendarIcon /> {b.date}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          </div>
        </div>
      </div>

      {/* Floating Status Notification */}
      <AnimatePresence>
        {statusMessage.text && (
          <motion.div 
            initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 50 }}
            className={`fixed bottom-8 left-1/2 -translate-x-1/2 px-8 py-4 rounded-2xl shadow-2xl z-50 font-black text-white flex items-center gap-3 ${statusMessage.type === 'success' ? 'bg-green-600' : 'bg-red-600'}`}
          >
            {statusMessage.type === 'success' ? '✓' : '!'} {statusMessage.text}
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}