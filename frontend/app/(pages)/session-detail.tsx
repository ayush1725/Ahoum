"use client";
import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import api from '../api';

export default function SessionDetailPage({ id }: { id: string }) {
  const [session, setSession] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [booking, setBooking] = useState(false);
  const [booked, setBooked] = useState(false);

  // MOCK-ONLY: Always use mock data for UI development
  useEffect(() => {
    setTimeout(() => {
      setSession({
        id,
        title: 'React Basics',
        description: 'Master the fundamentals of React components, hooks, and state management in this beginner-friendly session.',
        creatorName: 'Jane Doe'
      });
      setLoading(false);
    }, 500);
  }, [id]);

  if (loading) {
    return (
      <main className="min-h-screen bg-[#f8fafc] py-20 px-4 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent animate-spin rounded-full" />
      </main>
    );
  }

  if (!session) return null;

  return (
    <main className="min-h-screen bg-[#f8fafc] py-20 px-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-2xl mx-auto bg-white rounded-[2.5rem] shadow-2xl shadow-blue-900/10 overflow-hidden border border-white"
      >
        {/* Thematic Header */}
        <div className="h-40 bg-gradient-to-r from-blue-600 to-indigo-700 w-full" />
        
        <div className="p-12 -mt-20">
          <div className="bg-white w-24 h-24 rounded-3xl shadow-xl flex items-center justify-center text-blue-600 mb-8 border border-gray-50">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          
          <h1 className="text-4xl font-black text-gray-900 mb-3 tracking-tight">{session.title}</h1>
          <div className="flex items-center gap-2 mb-8">
            <span className="bg-blue-50 text-blue-700 text-xs font-black uppercase tracking-widest px-3 py-1 rounded-full">Session</span>
            <p className="text-gray-400 font-semibold italic text-lg">Hosted by {session.creatorName}</p>
          </div>
          
          {/* Black text for better visibility */}
          <div className="text-black leading-relaxed mb-12 text-xl font-medium bg-gray-50/50 p-6 rounded-2xl border border-gray-100">
            {session.description}
          </div>

          <AnimatePresence mode="wait">
            {!booked ? (
              <motion.button
                key="book-btn"
                exit={{ opacity: 0, y: -20 }}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black py-5 rounded-[1.5rem] shadow-xl shadow-blue-200 transition-all active:scale-[0.98] disabled:opacity-50 text-lg tracking-wide"
                onClick={() => {
                  setBooking(true);
                  // Simulate booking flow
                  setTimeout(() => {
                    setBooked(true);
                    setBooking(false);
                  }, 1200);
                }}
                disabled={booking}
              >
                {booking ? (
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent animate-spin rounded-full" />
                    Processing Booking...
                  </div>
                ) : 'Confirm Booking'}
              </motion.button>
            ) : (
              <motion.div 
                key="success-msg"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-green-50 border-2 border-green-100 text-green-700 p-6 rounded-[1.5rem] text-center font-black text-lg flex items-center justify-center gap-3"
              >
                <span className="text-2xl">🎉</span>
                Session Booked Successfully!
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </main>
  );
}