'use client';
import { GoogleLogin } from '@react-oauth/google';
import api from '../app/api'; 
import { setTokens } from '../app/jwt';
import { useState } from 'react';

export default function GoogleAuth() {
  const [isRedirecting, setIsRedirecting] = useState(false);

  const handleGoogleSuccess = async (credentialResponse: any) => {
    try {
      setIsRedirecting(true);
      // Backend OAuth Exchange
      const res = await api.post('/users/google/', {
        token: credentialResponse.credential 
      });

      if (res.data.access) {
        setTokens(res.data.access, res.data.refresh);
        window.location.href = '/dashboard'; 
      }
    } catch (err) {
      console.error("Backend OAuth Exchange Failed:", err);
      setIsRedirecting(false);
      alert("Verification failed. Ensure your backend is running.");
    }
  };

  return (
    // Flexbox container ensures the inner iframe stays centered
    <div className="w-full flex flex-col items-center justify-center min-w-[320px]">
      {isRedirecting ? (
        <div className="flex flex-col items-center space-y-4 py-4">
          <div className="w-10 h-10 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin"></div>
          <p className="text-xs font-bold text-indigo-600 animate-pulse tracking-widest uppercase">
            Verifying Identity...
          </p>
        </div>
      ) : (
        <div className="transition-all duration-300 hover:scale-[1.02] flex justify-center">
          <GoogleLogin 
            onSuccess={handleGoogleSuccess} 
            onError={() => setIsRedirecting(false)}
            theme="filled_blue"
            shape="pill"
            size="large"
            // Explicitly defining width for the Google Button Iframe
            width="320"
            text="continue_with"
          />
        </div>
      )}
    </div>
  );
}