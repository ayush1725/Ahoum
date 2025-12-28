'use client';

// Updated import to reach outside the 'app' folder
import GoogleAuth from '../../(components)/GoogleAuth';

export default function LoginPage() {
  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#f8f9fa]">
      
      {/* 1. Split Background Design */}
      <div className="absolute inset-0 flex w-full h-full">
        {/* Left Side: Spiritual Indigo Gradient */}
        <div className="hidden md:block w-1/2 h-full bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e]">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[120px]"></div>
        </div>
        {/* Right Side: Clean Neutral Minimalist */}
        <div className="w-full md:w-1/2 h-full bg-[#f8f9fa]"></div>
      </div>

      {/* 2. Abstract Decorative Elements */}
      <div className="absolute right-0 bottom-0 opacity-20 md:opacity-100 pointer-events-none translate-x-1/4 translate-y-1/4">
        <div className="w-[600px] h-[600px] bg-indigo-600/5 rounded-full blur-3xl text-indigo-200">
             <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full opacity-20">
                <path fill="currentColor" d="M100,20 C120,20 135,40 135,60 C135,80 120,95 100,95 C80,95 65,80 65,60 C65,40 80,20 100,20 Z M100,110 C140,110 170,140 170,180 L30,180 C30,140 60,110 100,110 Z" />
            </svg>
        </div>
      </div>

      {/* 3. The Central Glassmorphic Card */}
      <div className="relative z-10 w-full max-w-2xl px-6">
        <div className="backdrop-blur-2xl bg-white/70 border border-white/40 rounded-[3rem] shadow-[0_35px_60px_-15px_rgba(0,0,0,0.15)] p-10 md:p-16 overflow-hidden">
          
          <div className="relative text-center space-y-12">
            {/* Branding Section */}
            <div className="space-y-4">
              <h1 className="text-6xl font-black tracking-tighter text-gray-900 leading-none">
                <span className="text-indigo-600">AH</span>OUM
              </h1>
              <p className="text-xl font-medium text-gray-500 tracking-tight">
                Spiritual Bookings
              </p>
            </div>

            {/* Login Action Section */}
            <div className="py-4">
              <div className="relative mb-12">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-200/60"></div>
                </div>
                <div className="relative flex justify-center text-[10px] uppercase tracking-[0.4em] font-bold">
                  <span className="bg-transparent px-6 text-gray-400">Secure Access</span>
                </div>
              </div>

              {/* Your Backend-Exchange Auth Component */}
              <div className="flex justify-center transform transition-all hover:scale-105">
                <GoogleAuth />
              </div>
            </div>

            {/* Footer / Legal */}
            <div className="pt-6 border-t border-gray-100/50">
                <p className="text-[10px] text-gray-400 max-w-xs mx-auto leading-relaxed">
                  By signing in, you agree to Ahoum's <br />
                  <span className="underline decoration-indigo-200 hover:text-indigo-600 cursor-pointer">Terms of Service</span> & <span className="underline decoration-indigo-200 hover:text-indigo-600 cursor-pointer">Privacy Policy</span>.
                </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}