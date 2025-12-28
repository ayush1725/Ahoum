"use client";
import { useEffect, useState } from 'react';
import api from '../api';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { getUserFromToken } from '../jwt';

export default function HomePage() {
  const [sessions, setSessions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const user = getUserFromToken();

  useEffect(() => {
    // High-fidelity Mock data
    const mockSessions = [
      { id: 1, title: 'React Basics', description: 'Intro to React for beginners. Learn components, state, and props.', creatorName: 'Jane Doe' },
      { id: 2, title: 'Advanced Next.js', description: 'Deep dive into Server Components, Middleware, and Parallel Routes.', creatorName: 'John Smith' },
      { id: 3, title: 'Tailwind Mastery', description: 'Build stunning interfaces at lightning speed with utility classes.', creatorName: 'Alex Rivers' },
    ];
    
    setTimeout(() => {
      setSessions(mockSessions);
      setLoading(false);
    }, 600);
  }, []);

  return (
    <main className="min-h-screen bg-[#f8fafc] pb-24">
      {/* Hero Header */}
      <div className="h-80 bg-gradient-to-br from-blue-600 via-indigo-700 to-blue-800 w-full pt-16 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center text-white gap-8">
          <div className="text-center md:text-left">
            <motion.h1 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-5xl md:text-6xl font-black tracking-tighter mb-4"
            >
              Expert Sessions
            </motion.h1>
            <p className="text-blue-100 text-xl font-medium max-w-lg">
              Elevate your skills with 1-on-1 mentorship from industry professionals.
            </p>
          </div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="shrink-0"
          >
            {user ? (
              <Link href="/dashboard" className="bg-white/20 hover:bg-white/30 backdrop-blur-xl text-white px-10 py-4 rounded-2xl font-black text-lg border border-white/40 transition-all block">
                Go to Dashboard
              </Link>
            ) : (
              <Link href="/login" className="bg-white text-blue-700 px-12 py-4 rounded-2xl font-black text-lg shadow-2xl hover:shadow-white/20 transition-all block active:scale-95">
                Join Now
              </Link>
            )}
          </motion.div>
        </div>
      </div>

      {/* Catalog Grid */}
      <section className="max-w-6xl mx-auto px-6 -mt-12">
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-64 bg-gray-200 animate-pulse rounded-[2.5rem]" />
            ))}
          </div>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {sessions.map((session, index) => (
              <motion.div 
                key={session.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <Link 
                  href={`/session/${session.id}`} 
                  className="group block bg-white rounded-[2.5rem] p-8 border border-gray-100 shadow-xl shadow-blue-900/5 hover:shadow-2xl hover:shadow-blue-900/10 transition-all h-full transform hover:-translate-y-2"
                >
                  <div className="bg-blue-50 text-blue-600 w-16 h-16 rounded-[1.5rem] mb-6 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                  </div>
                  <h2 className="text-2xl font-black text-gray-900 mb-3 tracking-tight group-hover:text-blue-600 transition-colors">
                    {session.title}
                  </h2>
                  <p className="text-gray-500 font-medium leading-relaxed mb-8 line-clamp-3">
                    {session.description}
                  </p>
                  <div className="mt-auto flex items-center gap-3 pt-6 border-t border-gray-50">
                    <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 text-xs font-black">
                      {session.creatorName.charAt(0)}
                    </div>
                    <span className="text-sm font-bold text-gray-400">By <span className="text-gray-900">{session.creatorName}</span></span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}