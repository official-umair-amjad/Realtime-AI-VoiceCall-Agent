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

  const borderClasses = {
    small: 'w-18 h-18',
    medium: 'w-26 h-26',
    large: 'w-34 h-34'
  };

  return (
    <div className="flex items-center justify-center relative">
      {/* Animated circular border - only when speaking */}
      {isSpeaking && (
        <div 
          className={`absolute ${borderClasses[size]} rounded-full border-4 opacity-80`}
          style={{
            background: 'conic-gradient(from 0deg, #ff006e, #8338ec, #3a86ff, #06ffa5, #ffbe0b, #ff006e)',
            animation: 'rotateBorder 3s linear infinite',
            padding: '4px',
            borderRadius: '50%'
          }}
        >
          <div className={`${sizeClasses[size]} bg-gray-900 rounded-full`} />
        </div>
      )}
      
      {/* Outer pulse ring - only when speaking */}
      {isSpeaking && (
        <div className={`absolute ${pulseClasses[size]} rounded-full border-2 border-cyan-400 animate-ping opacity-60`} />
      )}
      
      {/* Main circular indicator */}
      <div 
        className={`
          ${sizeClasses[size]} 
          rounded-full 
          flex items-center justify-center 
          transition-all duration-300 ease-in-out relative overflow-hidden
          ${isConnected 
            ? 'shadow-lg shadow-purple-500/30' 
            : 'shadow-md'
          }
        `}
        style={{
          background: isConnected 
            ? isSpeaking 
              ? 'conic-gradient(from 45deg, #ff006e, #8338ec, #3a86ff, #06ffa5, #ffbe0b, #ff9500, #ff006e)'
              : 'linear-gradient(135deg, #06ffa5, #3a86ff)'
            : 'linear-gradient(135deg, #6b7280, #4b5563)',
          animation: isSpeaking ? 'rotateGradient 4s ease-in-out infinite' : 'none'
        }}
      >
        {/* Dynamic gradient overlay when speaking */}
        {isSpeaking && (
          <div 
            className="absolute inset-0 rounded-full opacity-70"
            style={{
              background: 'radial-gradient(circle at 30% 40%, rgba(255, 255, 255, 0.8) 0%, transparent 50%), radial-gradient(circle at 70% 60%, rgba(255, 255, 255, 0.6) 0%, transparent 50%)',
              animation: 'moveGradient 2s ease-in-out infinite alternate'
            }}
          />
        )}
        
        {/* Inner rotating gradient when speaking */}
        {isSpeaking && (
          <div 
            className="absolute inset-2 rounded-full opacity-60"
            style={{
              background: 'conic-gradient(from 180deg, transparent, rgba(255, 255, 255, 0.4), transparent)',
              animation: 'spinInner 1.5s linear infinite'
            }}
          />
        )}
        
        {/* Animated wave bars when speaking */}
        {isSpeaking && (
          <div className="flex items-center justify-center space-x-1 z-10 relative">
            {[1, 2, 3, 4, 5].map((bar) => (
              <div
                key={bar}
                className="bg-white/90 rounded-full shadow-sm"
                style={{
                  width: '3px',
                  height: '12px',
                  animation: `wave 1.2s ease-in-out infinite`,
                  animationDelay: `${bar * 0.15}s`
                }}
              />
            ))}
          </div>
        )}
        
        {/* Status icon when not speaking */}
        {!isSpeaking && (
          <div className="text-white text-2xl z-10 relative drop-shadow-lg">
            {isConnected ? '🎤' : '🔇'}
          </div>
        )}
      </div>

      {/* Custom CSS for animations */}
      <style jsx>{`
        @keyframes wave {
          0%, 100% { 
            height: 8px; 
            opacity: 0.7; 
          }
          50% { 
            height: 20px; 
            opacity: 1; 
          }
        }

        @keyframes rotateGradient {
          0% { 
            transform: rotate(0deg) scale(1);
          }
          50% { 
            transform: rotate(180deg) scale(1.05);
          }
          100% { 
            transform: rotate(360deg) scale(1);
          }
        }

        @keyframes rotateBorder {
          0% { 
            transform: rotate(0deg);
          }
          100% { 
            transform: rotate(360deg);
          }
        }

        @keyframes moveGradient {
          0% { 
            transform: translate(-10%, -10%) rotate(0deg);
          }
          100% { 
            transform: translate(10%, 10%) rotate(180deg);
          }
        }

        @keyframes spinInner {
          0% { 
            transform: rotate(0deg);
          }
          100% { 
            transform: rotate(360deg);
          }
        }
      `}</style>
    </div>
  );
}
