"use client";
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import api from '../api';

const EditIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>;
const TicketIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" /></svg>;

export default function UserDashboard() {
  const [bookings, setBookings] = useState<any[]>([]);
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editing, setEditing] = useState(false);
  
  // Form States
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [bio, setBio] = useState('');
  const [avatar, setAvatar] = useState('');

  useEffect(() => {
    // Mock data including a past date for history tracking
    const mockProfile = {
      first_name: 'Satyam',
      last_name: 'Gautam',
      bio: 'Frontend developer and React enthusiast.',
      avatar: 'https://randomuser.me/api/portraits/men/44.jpg',
    };
    const mockBookings = [
      { id: 1, sessionTitle: 'React Basics', date: '2025-12-28' },
      { id: 2, sessionTitle: 'Advanced Next.js', date: '2026-01-05' },
      { id: 3, sessionTitle: 'Intro to Web Design', date: '2023-05-12' }, // Past booking
    ];
    
    setTimeout(() => {
      setProfile(mockProfile);
      setFirstName(mockProfile.first_name);
      setLastName(mockProfile.last_name);
      setBio(mockProfile.bio);
      setAvatar(mockProfile.avatar);
      setBookings(mockBookings);
      setLoading(false);
    }, 500);
  }, []);

  // Helper to determine if a session is in the past
  const isPast = (dateStr: string) => new Date(dateStr) < new Date();

  const handleSave = async () => {
    setEditing(false);
    setLoading(true);
    try {
      await api.put('/api/profile', { 
        first_name: firstName, 
        last_name: lastName, 
        bio, 
        avatar 
      });
      setProfile({ ...profile, first_name: firstName, last_name: lastName, bio, avatar });
    } catch {
      setError('Failed to update profile.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return (
    <div className="flex items-center justify-center min-h-screen bg-[#f8fafc]">
      <div className="flex flex-col items-center">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600 mb-4"></div>
        <p className="text-gray-500 font-medium">Loading your profile...</p>
      </div>
    </div>
  );

  return (
    <main className="min-h-screen bg-[#f8fafc] pb-20 font-sans">
      <div className="h-64 bg-gradient-to-r from-blue-600 to-indigo-700 w-full" />

      <div className="max-w-4xl mx-auto px-4 -mt-32">
        {/* Profile Card Section */}
        <section className="bg-white rounded-3xl shadow-xl shadow-blue-900/5 p-8 mb-10 border border-white/60 backdrop-blur-sm">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col md:flex-row items-center md:items-start gap-10"
          >
            <div className="relative group shrink-0">
              <div className="absolute -inset-1 bg-gradient-to-tr from-blue-400 to-indigo-500 rounded-full blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
              {avatar ? (
                <img 
                  src={avatar} 
                  alt="Profile Avatar" 
                  className="relative w-40 h-40 rounded-full border-4 border-white shadow-md object-cover bg-gray-100" 
                />
              ) : (
                <div className="relative w-40 h-40 rounded-full border-4 border-white shadow-md bg-gray-200 flex items-center justify-center text-gray-400 text-4xl font-bold">
                  {firstName?.charAt(0)}
                </div>
              )}
            </div>

            <div className="flex-1 text-center md:text-left pt-2">
              <AnimatePresence mode="wait">
                {editing ? (
                  <motion.div 
                    key="edit-form"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-4"
                  >
                    <div className="md:col-span-1">
                      <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1 ml-1">First Name</label>
                      <input
                        className="w-full border-2 border-gray-50 p-3 rounded-2xl focus:border-blue-500 focus:bg-white bg-gray-50 outline-none transition-all text-black font-medium"
                        value={firstName}
                        onChange={e => setFirstName(e.target.value)}
                      />
                    </div>
                    <div className="md:col-span-1">
                      <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1 ml-1">Last Name</label>
                      <input
                        className="w-full border-2 border-gray-50 p-3 rounded-2xl focus:border-blue-500 focus:bg-white bg-gray-50 outline-none transition-all text-black font-medium"
                        value={lastName}
                        onChange={e => setLastName(e.target.value)}
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1 ml-1">Bio</label>
                      <textarea
                        className="w-full border-2 border-gray-50 p-3 rounded-2xl focus:border-blue-500 focus:bg-white bg-gray-50 outline-none transition-all h-24 resize-none text-black font-medium"
                        value={bio}
                        onChange={e => setBio(e.target.value)}
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1 ml-1">Avatar Image URL</label>
                      <input
                        className="w-full border-2 border-gray-50 p-3 rounded-2xl focus:border-blue-500 focus:bg-white bg-gray-50 outline-none transition-all text-black font-medium"
                        value={avatar}
                        onChange={e => setAvatar(e.target.value)}
                      />
                    </div>
                    <div className="md:col-span-2 flex gap-3 pt-2">
                      <button className="bg-blue-600 text-white px-8 py-3 rounded-2xl font-bold shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all active:scale-95" onClick={handleSave}>Save Changes</button>
                      <button className="text-gray-500 px-6 py-3 hover:bg-gray-100 rounded-2xl font-semibold transition-all" onClick={() => setEditing(false)}>Cancel</button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div 
                    key="profile-info"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="space-y-4"
                  >
                    <div>
                      <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">{firstName} {lastName}</h1>
                      <p className="text-blue-600 font-bold text-sm uppercase tracking-widest mt-1">Verified Member</p>
                    </div>
                    <p className="text-gray-600 text-lg leading-relaxed max-w-lg">{bio}</p>
                    <button 
                      className="inline-flex items-center text-blue-600 font-bold hover:text-blue-800 transition-all group" 
                      onClick={() => setEditing(true)}
                    >
                      <EditIcon /> 
                      <span className="border-b-2 border-transparent group-hover:border-blue-800 pb-0.5 transition-all">Edit Public Profile</span>
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </section>

        {/* Learning History Section */}
        <section>
          <div className="flex items-center justify-between mb-8 px-2">
            <h2 className="text-2xl font-black text-gray-900">My Learning History</h2>
            <div className="flex items-center gap-4">
               <span className="bg-blue-50 text-blue-700 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest">
                 {bookings.filter(b => !isPast(b.date)).length} Active
               </span>
               <span className="bg-gray-100 text-gray-500 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest">
                 {bookings.filter(b => isPast(b.date)).length} Completed
               </span>
            </div>
          </div>

          <div className="space-y-4">
            {bookings.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).map((b, index) => {
              const past = isPast(b.date);
              return (
                <motion.div 
                  key={b.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={!past ? { x: 8, backgroundColor: "#ffffff" } : {}}
                  className={`group p-6 rounded-3xl border transition-all flex items-center justify-between ${
                    past 
                      ? 'bg-gray-50/50 border-gray-100 opacity-70 grayscale' 
                      : 'bg-white border-white shadow-sm hover:shadow-xl hover:shadow-blue-900/5 cursor-pointer'
                  }`}
                >
                  <div className="flex items-center gap-6">
                    <div className={`p-4 rounded-2xl transition-all duration-300 shadow-inner ${
                      past ? 'bg-gray-200 text-gray-400' : 'bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white'
                    }`}>
                      <TicketIcon />
                    </div>
                    <div>
                      <h3 className={`font-bold text-xl tracking-tight ${past ? 'text-gray-500' : 'text-gray-900'}`}>
                        {b.sessionTitle}
                      </h3>
                      <p className="text-gray-400 font-semibold text-sm mt-0.5">
                        {past ? 'Session completed on' : 'Scheduled for'} {b.date}
                      </p>
                    </div>
                  </div>
                  
                  {past ? (
                    <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 bg-gray-100 px-3 py-1 rounded-lg">Archived</span>
                  ) : (
                    <div className="bg-gray-50 p-2 rounded-xl group-hover:bg-blue-50 group-hover:text-blue-600 transition-all">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </section>
      </div>

      <AnimatePresence>
        {error && (
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-10 left-1/2 -translate-x-1/2 bg-red-600 text-white px-10 py-4 rounded-3xl shadow-2xl z-50 font-bold flex items-center gap-3"
          >
            <span className="w-6 h-6 bg-red-800 rounded-full flex items-center justify-center">!</span>
            {error}
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}