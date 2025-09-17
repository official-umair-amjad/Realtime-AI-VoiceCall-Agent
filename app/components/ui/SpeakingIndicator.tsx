import React from 'react';

interface SpeakingIndicatorProps {
  isConnected: boolean;
  isSpeaking?: boolean;
  size?: 'small' | 'medium' | 'large';
}

export default function SpeakingIndicator({ 
  isConnected, 
  isSpeaking = false,
  size = 'large' 
}: SpeakingIndicatorProps) {
  const sizeClasses = {
    small: 'w-16 h-16',
    medium: 'w-24 h-24', 
    large: 'w-32 h-32'
  };

  const pulseClasses = {
    small: 'w-20 h-20',
    medium: 'w-28 h-28',
    large: 'w-36 h-36'
  };

  return (
    <div className="flex items-center justify-center relative">
      {/* Outer pulse ring - only when speaking */}
      {isSpeaking && (
        <div className={`absolute ${pulseClasses[size]} rounded-full border-2 border-blue-400 animate-ping opacity-75`} />
      )}
      
      {/* Middle pulse ring - only when speaking */}
      {isSpeaking && (
        <div 
          className={`absolute ${pulseClasses[size]} rounded-full border border-blue-300 animate-pulse opacity-50`} 
          style={{ animationDelay: '0.5s' }}
        />
      )}
      
      {/* Main circular indicator */}
      <div 
        className={`
          ${sizeClasses[size]} 
          rounded-full 
          flex items-center justify-center 
          transition-all duration-300 ease-in-out relative overflow-hidden
          ${isConnected 
            ? isSpeaking 
              ? 'bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500 shadow-lg shadow-blue-500/50' 
              : 'bg-gradient-to-br from-emerald-400 to-blue-500 shadow-md shadow-emerald-500/30'
            : 'bg-gradient-to-br from-gray-600 to-gray-700 shadow-md'
          }
        `}
      >
        {/* Inner glow effect when speaking */}
        {isSpeaking && (
          <div className="absolute inset-0 rounded-full bg-white/20 animate-pulse" />
        )}
        
        {/* Animated wave bars when speaking */}
        {isSpeaking && (
          <div className="flex items-center justify-center space-x-1">
            {[1, 2, 3, 4, 5].map((bar) => (
              <div
                key={bar}
                className="bg-white rounded-full opacity-80"
                style={{
                  width: '3px',
                  height: '12px',
                  animation: `wave 1.5s ease-in-out infinite`,
                  animationDelay: `${bar * 0.1}s`
                }}
              />
            ))}
          </div>
        )}
        
        {/* Status icon when not speaking */}
        {!isSpeaking && (
          <div className="text-white text-2xl">
            {isConnected ? '🎤' : '🔇'}
          </div>
        )}
      </div>

      {/* Custom CSS for wave animation */}
      <style jsx>{`
        @keyframes wave {
          0%, 100% { height: 8px; }
          50% { height: 20px; }
        }
      `}</style>
    </div>
  );
}
