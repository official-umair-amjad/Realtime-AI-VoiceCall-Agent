import React, { useState, useEffect } from 'react';
import SpeakingIndicator from '../ui/SpeakingIndicator';

interface PreviewScreenProps {
  log: string[];
  connected: boolean;
}

export default function PreviewScreen({ log, connected }: PreviewScreenProps) {
  const [isSpeaking, setIsSpeaking] = useState(false);

  // Simulate speaking state based on log activity (this would be replaced with actual speaking detection)
  useEffect(() => {
    if (connected && log.length > 0) {
      const lastLog = log[log.length - 1];
      if (lastLog.includes("🤖") || lastLog.includes("response received")) {
        setIsSpeaking(true);
        const timeout = setTimeout(() => setIsSpeaking(false), 3000);
        return () => clearTimeout(timeout);
      }
    }
  }, [log, connected]);

  return (
    <div className="h-screen w-full flex flex-col bg-transparent">
      {/* Header */}
      <div className="border-b border-gray-700/50 px-6 py-4 bg-gray-900/40 backdrop-blur-lg">
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-semibold text-gray-100 drop-shadow-lg">Voice Interface</h2>
          <span className={`text-sm font-medium px-3 py-1 rounded-full backdrop-blur-sm ${
            connected 
              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/30' 
              : 'bg-gray-500/20 text-gray-400 border border-gray-500/30'
          }`}>
            {connected ? '🟢 Connected' : '🔴 Disconnected'}
          </span>
        </div>
      </div>
      
      {/* Speaking Indicator Area */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-8 bg-gradient-to-b from-gray-900/20 to-gray-800/40 backdrop-blur-sm">
        <div className="mb-6">
          <SpeakingIndicator 
            isConnected={connected} 
            isSpeaking={isSpeaking}
            size="large"
          />
        </div>
        
        <div className="text-center bg-white/5 backdrop-blur-md p-6 rounded-xl border border-white/10 shadow-lg max-w-md">
          <h3 className="text-xl font-medium text-gray-200 mb-2 drop-shadow-lg">
            {connected ? 'Ready to Talk' : 'Not Connected'}
          </h3>
          <p className="text-gray-400 text-sm">
            {connected 
              ? isSpeaking 
                ? 'AI is speaking...' 
                : 'Start speaking and the AI will respond with voice'
              : 'Connect to start your voice conversation'
            }
          </p>
        </div>
      </div>
      
      {/* Activity Log - Smaller and Scrollable */}
      <div className="h-64 border-t border-gray-700/50 bg-gray-900/60 backdrop-blur-xl">
        <div className="px-6 py-3 border-b border-gray-700/50 bg-gradient-to-r from-gray-800/40 to-transparent">
          <h4 className="text-sm font-medium text-gray-300">Activity Log</h4>
        </div>
        
        <div className="h-52 px-6 py-3 overflow-auto">
          {log.length === 0 ? (
            <div className="h-full flex items-center justify-center">
              <div className="text-center text-gray-500">
                <div className="text-2xl mb-2">📝</div>
                <p className="text-sm">No activity yet.</p>
              </div>
            </div>
          ) : (
            <div className="space-y-2">
              {log.map((l, i) => (
                <div 
                  key={i} 
                  className={`text-xs font-mono px-3 py-2 rounded-md border backdrop-blur-sm ${
                    l.includes("❌") 
                      ? "bg-red-500/10 text-red-300 border-red-400/20" 
                      : l.includes("✅") 
                      ? "bg-emerald-500/10 text-emerald-300 border-emerald-400/20" 
                      : l.includes("🤖") 
                      ? "bg-blue-500/10 text-blue-300 border-blue-400/20"
                      : "bg-white/5 text-gray-300 border-white/10"
                  }`}
                >
                  {l}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
