import React from 'react';

export default function BackgroundElements() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {/* Floating colored objects */}
      <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-gradient-to-br from-purple-500/40 to-pink-500/40 rounded-full blur-xl animate-pulse" />
      <div className="absolute top-3/4 right-1/4 w-24 h-24 bg-gradient-to-br from-blue-500/40 to-cyan-500/40 rounded-full blur-xl animate-pulse" style={{ animationDelay: '1s' }} />
      <div className="absolute top-1/2 left-1/6 w-20 h-20 bg-gradient-to-br from-emerald-500/40 to-green-500/40 rounded-full blur-xl animate-pulse" style={{ animationDelay: '2s' }} />
      <div className="absolute bottom-1/4 right-1/3 w-28 h-28 bg-gradient-to-br from-orange-500/40 to-yellow-500/40 rounded-full blur-xl animate-pulse" style={{ animationDelay: '1.5s' }} />
      <div className="absolute top-1/6 right-1/6 w-16 h-16 bg-gradient-to-br from-indigo-500/40 to-purple-500/40 rounded-full blur-xl animate-pulse" style={{ animationDelay: '0.5s' }} />
      
      {/* Moving particles */}
      <div className="absolute top-1/3 left-1/2 w-2 h-2 bg-blue-400/60 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
      <div className="absolute bottom-1/3 left-1/3 w-2 h-2 bg-purple-400/60 rounded-full animate-bounce" style={{ animationDelay: '0.8s' }} />
      <div className="absolute top-2/3 right-1/2 w-2 h-2 bg-emerald-400/60 rounded-full animate-bounce" style={{ animationDelay: '1.2s' }} />
      <div className="absolute bottom-1/2 right-1/4 w-2 h-2 bg-pink-400/60 rounded-full animate-bounce" style={{ animationDelay: '0.6s' }} />
      
      {/* Gradient mesh background */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-purple-900/40 via-transparent to-blue-900/40" />
        <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-bl from-pink-900/40 via-transparent to-emerald-900/40" />
      </div>
      
      {/* Animated line patterns */}
      <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.1" />
          </linearGradient>
        </defs>
        <path 
          d="M0,100 Q150,50 300,100 T600,100" 
          stroke="url(#lineGradient)" 
          strokeWidth="2" 
          fill="none"
          className="animate-pulse"
        />
        <path 
          d="M100,200 Q250,150 400,200 T700,200" 
          stroke="url(#lineGradient)" 
          strokeWidth="1" 
          fill="none"
          className="animate-pulse"
          style={{ animationDelay: '1s' }}
        />
      </svg>
    </div>
  );
}
