'use client';
import { useSearchParams, useRouter } from 'next/navigation';
import { useState } from 'react';
import api from '../api';

export default function PaymentPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const sessionId = searchParams.get('session_id');
  const price = searchParams.get('price');
  const title = searchParams.get('title');
  const [loading, setLoading] = useState(false);

  const processBooking = async () => {
    setLoading(true);
    try {
      // Endpoint from sheet: POST /api/bookings/create/
      await api.post('/bookings/create/', {
        session: sessionId,
        status: 'CONFIRMED'
      });
      alert("Booking Successful! Namaste.");
      router.push('/dashboard');
    } catch (err) {
      alert("Connection failed. Please check your credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f8f9fa] p-6">
      <div className="w-full max-w-xl bg-white p-12 md:p-20 rounded-[4rem] shadow-2xl text-center border border-gray-50">
        <h2 className="text-4xl font-black text-gray-900 mb-2 tracking-tight">Confirm Flow</h2>
        <p className="text-gray-500 mb-10 font-medium">Finalize your talent exchange.</p>
        
        <div className="bg-indigo-50 p-10 rounded-[3rem] mb-12">
          <p className="text-gray-500 font-bold mb-2">{title}</p>
          <p className="text-[10px] font-black uppercase text-indigo-400 tracking-widest mb-1">Total Exchange</p>
          <p className="text-6xl font-black text-indigo-600">${price}</p>
        </div>

        <button 
          onClick={processBooking}
          disabled={loading}
          className="w-full py-6 bg-gray-900 text-white rounded-[2rem] font-black text-xl hover:bg-black transition-all shadow-xl disabled:bg-gray-400"
        >
          {loading ? 'Processing...' : 'Confirm & Pay'}
        </button>
      </div>
    </div>
  );
}