'use client';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect, useState, useRef } from 'react';
import api from '../api';

export default function Dashboard() {
  const { user, loading, logout } = useAuth();
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);

  // UI States
  const [activeTab, setActiveTab] = useState('overview');
  const [bookings, setBookings] = useState([]);
  const [sessions, setSessions] = useState([]);
  const [fetching, setFetching] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);

  // Form States
  const [formData, setFormData] = useState({ first_name: '', last_name: '', bio: '' });
  const [sessionData, setSessionData] = useState({ title: '', description: '', price: '', duration: '' });
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  useEffect(() => {
    const initDashboard = async () => {
      try {
        //  Remove leading slash to correctly hit /api/users/profile/
        await api.get('users/profile/'); 
        if (user) {
          setFormData({
            first_name: user.first_name || '',
            last_name: user.last_name || '',
            bio: user.bio || ''
          });
          user.role === 'CREATOR' ? fetchCreatorSessions() : fetchUserBookings();
        }
      } catch (err) { console.error("Initialization failed", err); }
    };

    if (!loading && !user) router.push('/login');
    else if (user) initDashboard();
  }, [user, loading]);

  // Fetching Logic 
  const fetchUserBookings = async () => {
    try {
      setFetching(true);
      // Relative path
      const res = await api.get('bookings/'); 
      setBookings(res.data);
    } catch (err) { console.error(err); } finally { setFetching(false); }
  };

  const fetchCreatorSessions = async () => {
    try {
      setFetching(true);
      // Relative path
      const res = await api.get('sessions/creator/'); 
      setSessions(res.data);
    } catch (err) { console.error(err); } finally { setFetching(false); }
  };

  // Profile Update Logic
  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    const data = new FormData();
    Object.entries(formData).forEach(([key, val]) => data.append(key, val));
    if (selectedFile) data.append('avatar', selectedFile);

    try {
      // Relative path
      // Set Content-Type to multipart/form-data
      await api.patch('users/profile/', data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      }); 
      alert("Profile updated successfully!");
      window.location.reload();
    } catch (err) { 
      console.error("Update error detail:", err);
      alert("Update failed. Ensure trailing slashes are present and CSRF is allowed."); 
    }
  };

  // Session Creation Logic
  const handleCreateSession = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      // Relative path
      await api.post('sessions/create/', sessionData); 
      setShowCreateModal(false);
      fetchCreatorSessions();
      alert("Session published!");
    } catch (err) { alert("Failed to create session."); }
  };

  const handleDeleteSession = async (id: number) => {
    if (confirm("Delete this session?")) {
      try {
        // Relative path
        await api.delete(`sessions/delete/${id}/`); 
        setSessions(sessions.filter((s: any) => s.id !== id));
      } catch (err) { alert("Error deleting."); }
    }
  };

  // ... (Rest of your component remains the same)
  if (loading || !user) return <div className="h-screen flex items-center justify-center bg-white text-indigo-600 font-bold">Connecting to Ahoum...</div>;

  const isCreator = user.role === 'CREATOR';

  return (
    <div className="flex min-h-screen bg-[#f8f9fa] text-gray-900">
      <aside className="w-64 bg-[#24243e] text-white flex flex-col p-6 shrink-0">
        <h1 className="text-2xl font-black tracking-tighter mb-10 text-indigo-400">AH<span className="text-white">OUM</span></h1>
        <nav className="flex-1 space-y-2">
          <button onClick={() => setActiveTab('overview')} className={`w-full text-left px-4 py-3 rounded-xl transition ${activeTab === 'overview' ? 'bg-indigo-600 font-bold shadow-lg' : 'text-gray-400 hover:bg-white/5'}`}>Overview</button>
          {!isCreator && <button onClick={() => router.push('/creators')} className="w-full text-left px-4 py-3 rounded-xl hover:bg-white/5 font-medium transition text-gray-300">Explore Creators</button>}
          <button onClick={() => setActiveTab('profile')} className={`w-full text-left px-4 py-3 rounded-xl transition ${activeTab === 'profile' ? 'bg-indigo-600 font-bold shadow-lg' : 'text-gray-400 hover:bg-white/5'}`}>Edit Profile</button>
        </nav>
        <button onClick={logout} className="mt-auto p-4 text-red-400 font-bold hover:bg-red-500/10 rounded-xl transition">Sign Out</button>
      </aside>

      <main className="flex-1 p-12 overflow-y-auto">
        {/* ... Header and Dynamic Tabs Content (same as before) ... */}
        <header className="mb-12 flex justify-between items-center">
          <h2 className="text-4xl font-black tracking-tight">
            {activeTab === 'profile' ? 'Profile Settings' : `Namaste, ${user.first_name}`}
          </h2>
          <div className="flex items-center gap-3 bg-white p-2 rounded-full border border-gray-100 pr-4">
            <img src={user.avatar || '/default-avatar.png'} className="w-10 h-10 rounded-full object-cover border border-indigo-100" alt="Profile" />
            <span className="text-[10px] font-black uppercase text-indigo-600 bg-indigo-50 px-2 py-1 rounded">{user.role}</span>
          </div>
        </header>

        {activeTab === 'profile' ? (
          <div className="max-w-2xl bg-white p-10 rounded-[2.5rem] shadow-sm border border-gray-100">
            <form onSubmit={handleUpdateProfile} className="space-y-8">
              <div className="flex flex-col items-center gap-4">
                <div className="relative group cursor-pointer" onClick={() => fileInputRef.current?.click()}>
                  <img src={previewUrl || user.avatar || '/default-avatar.png'} className="w-32 h-32 rounded-full object-cover border-4 border-indigo-50 group-hover:opacity-75 transition" />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition"><span className="text-xs font-bold text-indigo-600 bg-white px-2 py-1 rounded shadow">Change</span></div>
                </div>
                <input type="file" ref={fileInputRef} onChange={(e) => { if (e.target.files?.[0]) { setSelectedFile(e.target.files[0]); setPreviewUrl(URL.createObjectURL(e.target.files[0])); } }} className="hidden" accept="image/*" />
              </div>
              <div className="grid grid-cols-2 gap-6">
                <input type="text" placeholder="First Name" value={formData.first_name} onChange={(e) => setFormData({ ...formData, first_name: e.target.value })} className="p-4 bg-gray-50 rounded-2xl border-none outline-none focus:ring-2 focus:ring-indigo-500" />
                <input type="text" placeholder="Last Name" value={formData.last_name} onChange={(e) => setFormData({ ...formData, last_name: e.target.value })} className="p-4 bg-gray-50 rounded-2xl border-none outline-none focus:ring-2 focus:ring-indigo-500" />
              </div>
              <textarea placeholder="Bio" value={formData.bio} onChange={(e) => setFormData({ ...formData, bio: e.target.value })} className="w-full p-4 bg-gray-50 rounded-2xl h-32 outline-none focus:ring-2 focus:ring-indigo-500" />
              <button type="submit" className="w-full py-4 bg-indigo-600 text-white font-bold rounded-2xl hover:bg-indigo-700 transition">Update Profile</button>
            </form>
          </div>
        ) : (
          /* List Views */
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm">
              <h4 className="text-[10px] font-bold text-gray-400 uppercase mb-2">{isCreator ? 'Active Sessions' : 'Total Bookings'}</h4>
              <p className="text-5xl font-black">{isCreator ? sessions.length : bookings.length}</p>
              {isCreator && <button onClick={() => setShowCreateModal(true)} className="mt-6 w-full py-3 bg-indigo-50 text-indigo-600 font-bold rounded-xl hover:bg-indigo-100 transition">+ New Session</button>}
            </div>
            <div className="lg:col-span-2 bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm">
              <h4 className="text-lg font-bold mb-6">{isCreator ? 'Manage Portfolio' : 'Recent Journey'}</h4>
              {fetching ? <div className="animate-pulse space-y-4">{[1, 2].map(i => <div key={i} className="h-20 bg-gray-50 rounded-2xl"></div>)}</div> : (isCreator ? sessions : bookings).length > 0 ? (
                <div className="space-y-4">
                  {(isCreator ? sessions : bookings).map((item: any) => (
                    <div key={item.id} className="p-5 bg-gray-50 rounded-2xl border border-gray-100 flex justify-between items-center hover:bg-white transition">
                      <div><p className="font-bold">{isCreator ? item.title : (item.session_name || "Session")}</p><p className="text-xs text-gray-500">{new Date(item.created_at || item.booking_date).toLocaleDateString()}</p></div>
                      <div className="flex items-center gap-4">
                        <span className="text-[10px] font-black uppercase bg-indigo-100 text-indigo-600 px-3 py-1 rounded-full">{isCreator ? `$${item.price}` : item.status}</span>
                        {isCreator && <button onClick={() => handleDeleteSession(item.id)} className="text-red-400 hover:text-red-600 transition text-sm font-bold">Delete</button>}
                      </div>
                    </div>
                  ))}
                </div>
              ) : <div className="py-20 text-center border-2 border-dashed border-gray-100 rounded-[2rem] text-gray-400">No activity found yet.</div>}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}