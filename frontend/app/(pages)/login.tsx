"use client";
import { useState } from 'react';
import api from '../api';
import { setToken } from '../jwt';

export default function LoginPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleOAuth = async (provider: 'google' | 'github') => {
    setLoading(true);
    setError('');
    try {
      // Redirect to backend OAuth endpoint
      window.location.href = `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/auth/login?provider=${provider}`;
    } catch (err: any) {
      setError('Login failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
      <div className="bg-white p-8 rounded shadow w-full max-w-sm">
        <h2 className="text-2xl font-bold mb-6 text-center">Sign in</h2>
        <button
          className="w-full bg-blue-600 text-white py-2 rounded mb-4 hover:bg-blue-700"
          onClick={() => handleOAuth('google')}
          disabled={loading}
        >
          Continue with Google
        </button>
        <button
          className="w-full bg-gray-800 text-white py-2 rounded hover:bg-gray-900"
          onClick={() => handleOAuth('github')}
          disabled={loading}
        >
          Continue with GitHub
        </button>
        {error && <div className="text-red-500 mt-4 text-center">{error}</div>}
      </div>
    </div>
  );
}
