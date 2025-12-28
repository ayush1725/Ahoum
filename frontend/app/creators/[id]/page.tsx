'use client';
import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import api from '../../api';

export default function CreatorSessions() {
  const { id } = useParams();
  const router = useRouter();
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSessions = async () => {
      try {
        // Corrected endpoint from sheet
        const res = await api.get('/api/sessions/creator/'); 
        // Filter sessions by the ID in the URL to show only this creator's offerings
        const filtered = res.data.filter((s: any) => s.creator === parseInt(id as string));
        setSessions(filtered);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchSessions();
  }, [id]);

  return (
    <div className="min-h-screen bg-white p-8 md:p-20">
      <div className="max-w-5xl mx-auto">
        <button onClick={() => router.push('/creators')} className="mb-10 text-gray-400 font-bold hover:text-indigo-600 transition text-xs uppercase tracking-widest">
          ← Back to Discovery
        </button>
        <h2 className="text-5xl font-black text-gray-900 mb-12 tracking-tight">Available Paths</h2>
        
        <div className="grid gap-8">
          {sessions.length > 0 ? sessions.map((session: any) => (
            <div key={session.id} className="p-10 bg-gray-50 rounded-[3rem] border border-gray-100 flex flex-col md:flex-row justify-between items-center gap-10 hover:bg-white hover:shadow-xl transition-all duration-500">
              <div className="flex-1">
                <h4 className="text-3xl font-black text-gray-900">{session.title}</h4>
                <p className="text-gray-500 mt-3 leading-relaxed">{session.description}</p>
                <div className="mt-6">
                  <span className="bg-white px-4 py-2 rounded-full text-[10px] font-black uppercase text-indigo-600 border border-gray-100">{session.duration} Minutes</span>
                </div>
              </div>
              <div className="text-center md:text-right shrink-0">
                <p className="text-5xl font-black text-gray-900 mb-6">${session.price}</p>
                <button 
                  onClick={() => router.push(`/payment?session_id=${session.id}&price=${session.price}&title=${encodeURIComponent(session.title)}`)}
                  className="bg-indigo-600 text-white px-12 py-5 rounded-full font-black text-lg hover:bg-indigo-700 transition shadow-xl shadow-indigo-100"
                >
                  Book Path
                </button>
              </div>
            </div>
          )) : (
            <p className="text-center py-20 text-gray-400 font-medium uppercase tracking-widest">No active sessions found for this guide.</p>
          )}
        </div>
      </div>
    </div>
  );
}