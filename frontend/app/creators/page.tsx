'use client';
import { useEffect, useState } from 'react';
import api from '../api'; 
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function CreatorsPage() {
  const [creators, setCreators] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  const specialties = ['All', 'Meditation', 'Yoga', 'Astrology', 'Reiki'];

  useEffect(() => {
    const fetchCreators = async () => {
      try {
        const res = await api.get('/api/sessions/'); 
        setCreators(res.data); 
      } catch (err) {
        console.error("Fetch error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchCreators();
  }, []);

  // Filter logic remains the same
  const filteredCreators = creators.filter((c: any) => {
    const matchesSearch = c.first_name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          (c.bio && c.bio.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesFilter = activeFilter === 'All' || (c.bio && c.bio.includes(activeFilter));
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="min-h-screen bg-[#f8f9fa] p-8 md:p-16 text-gray-900">
      <div className="max-w-7xl mx-auto">
        <button 
          onClick={() => router.push('/dashboard')} 
          className="mb-8 text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-indigo-600 transition"
        >
          ← Dashboard
        </button>

        <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-12 mb-12">
          <div className="space-y-4">
            <h1 className="text-7xl font-black tracking-tighter text-gray-900 leading-none">
              Spiritual <span className="text-indigo-600">Creators</span>
            </h1>
            <p className="text-xl text-gray-500 font-medium max-w-lg">Find your flow with our verified masters.</p>
          </div>

          <div className="relative w-full max-w-md">
            <input 
              type="text" 
              placeholder="Search masters..." 
              value={searchQuery} 
              onChange={(e) => setSearchQuery(e.target.value)} 
              className="w-full p-6 pl-16 bg-white rounded-[2rem] shadow-sm border border-gray-100 outline-none focus:ring-2 focus:ring-indigo-500 font-bold"
            />
            <span className="absolute left-6 top-1/2 -translate-y-1/2 text-2xl grayscale">🔍</span>
          </div>
        </header>

        <div className="flex gap-3 mb-12 overflow-x-auto pb-2 scrollbar-hide">
          {specialties.map(s => (
            <button 
              key={s} 
              onClick={() => setActiveFilter(s)}
              className={`px-6 py-3 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${activeFilter === s ? 'bg-indigo-600 text-white shadow-lg' : 'bg-white text-gray-400 hover:bg-gray-50'}`}
            >
              {s}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="text-center py-40 animate-pulse text-indigo-600 font-black tracking-widest uppercase">Scanning Frequencies...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {filteredCreators.map((creator: any) => (
              <Link href={`/creators/${creator.id}`} key={creator.id}>
                <div className="bg-white rounded-[3.5rem] p-10 shadow-sm hover:shadow-2xl transition-all duration-700 border border-gray-50 group cursor-pointer">
                  <div className="w-full h-80 rounded-[2.5rem] overflow-hidden mb-8 bg-indigo-50">
                    <img 
                      src={creator.avatar || '/default-avatar.png'} 
                      className="w-full h-full object-cover group-hover:scale-110 transition duration-1000" 
                      alt="Avatar" 
                    />
                  </div>
                  <h3 className="text-3xl font-black text-gray-900 tracking-tight">{creator.first_name} {creator.last_name}</h3>
                  <p className="text-indigo-600 text-[10px] font-black uppercase tracking-widest mt-2">{creator.role}</p>
                  <p className="text-gray-400 mt-6 line-clamp-3 text-sm leading-relaxed">{creator.bio || "Unlock your spiritual potential with specialized mindfulness sessions."}</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}