import React from 'react';
import { ActiveScreen, VoiceId, AVAILABLE_VOICES } from '../../types';

interface RightSidebarProps {
  activeScreen: ActiveScreen;
  selectedVoice: VoiceId;
  setSelectedVoice: (voice: VoiceId) => void;
  connected: boolean;
  loading: boolean;
  hasApiKey: boolean;
  log: string[];
  startAgent: () => Promise<void>;
  stopAgent: () => Promise<void>;
  clearLog: () => void;
}

export default function RightSidebar({
  activeScreen,
  selectedVoice,
  setSelectedVoice,
  connected,
  loading,
  hasApiKey,
  log,
  startAgent,
  stopAgent,
  clearLog
}: RightSidebarProps) {
  if (activeScreen !== 'preview') {
    return (
      <div className="h-screen w-full bg-gray-800/60 backdrop-blur-xl border-l border-gray-700/50 flex items-center justify-center">
        <div className="text-center text-gray-400">
          <div className="text-2xl mb-2">🔧</div>
          <p className="text-sm">No tools available</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen w-full bg-gray-800/60 backdrop-blur-xl border-l border-gray-700/50 flex flex-col">
      <div className="p-4 border-b border-gray-700/50 bg-gradient-to-b from-gray-800/40 to-transparent">
        <h3 className="font-semibold text-gray-100 drop-shadow-lg">Controls</h3>
        <p className="text-xs text-gray-400 mt-1">Voice settings & actions</p>
      </div>
      
      <div className="flex-1 p-4 space-y-4">
        {/* Voice Selection */}
        <div className="bg-white/5 backdrop-blur-md p-4 rounded-lg border border-white/10 shadow-lg">
          <label className="block text-sm font-medium text-gray-200 mb-2">
            🎵 Voice
          </label>
          <select 
            value={selectedVoice}
            onChange={(e) => setSelectedVoice(e.target.value as VoiceId)}
            disabled={connected || loading}
            className="w-full px-3 py-2 text-sm bg-black/20 backdrop-blur-sm border border-white/20 text-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-700/50 disabled:cursor-not-allowed disabled:text-gray-400"
          >
            {AVAILABLE_VOICES.map(voice => (
              <option key={voice.id} value={voice.id} className="bg-gray-800 text-gray-200">
                {voice.name}
              </option>
            ))}
          </select>
          {connected && (
            <p className="text-xs text-gray-400 mt-1">
              Locked during session
            </p>
          )}
        </div>

        {/* API Key Status */}
        <div className="bg-white/5 backdrop-blur-md p-3 rounded-lg border border-white/10 shadow-lg">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-200">API Key</span>
            <span className={`text-xs px-2 py-1 rounded-full border backdrop-blur-sm ${
              hasApiKey 
                ? 'bg-emerald-500/20 text-emerald-300 border-emerald-400/30' 
                : 'bg-red-500/20 text-red-300 border-red-400/30'
            }`}>
              {hasApiKey ? 'Set' : 'Missing'}
            </span>
          </div>
          {!hasApiKey && (
            <p className="text-xs text-gray-400 mt-1">
              Go to Settings to add your API key
            </p>
          )}
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          {!connected ? (
            <button 
              onClick={startAgent}
              disabled={loading || !hasApiKey}
              className="w-full py-3 px-4 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white rounded-lg hover:from-emerald-700 hover:to-emerald-800 disabled:bg-gray-600 disabled:cursor-not-allowed transition-all duration-200 font-medium shadow-lg hover:shadow-emerald-500/25"
            >
              {loading ? "🔄 Connecting..." : "🎙️ Start Call"}
            </button>
          ) : (
            <button 
              onClick={stopAgent}
              disabled={loading}
              className="w-full py-3 px-4 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-lg hover:from-red-700 hover:to-red-800 disabled:bg-gray-600 disabled:cursor-not-allowed transition-all duration-200 font-medium shadow-lg hover:shadow-red-500/25"
            >
              {loading ? "🔄 Stopping..." : "⏹️ End Call"}
            </button>
          )}
          
          {log.length > 0 && (
            <button 
              onClick={clearLog}
              className="w-full py-2 px-4 bg-gray-700 text-gray-200 border border-gray-600 rounded-lg hover:bg-gray-600 hover:border-gray-500 transition-colors text-sm"
            >
              🗑️ Clear Log
            </button>
          )}
        </div>

        {/* Usage Instructions */}
        <div className="bg-blue-500/10 backdrop-blur-md p-4 rounded-lg border border-blue-400/20 mt-6 shadow-lg">
          <h4 className="text-sm font-medium text-blue-300 mb-2">💡 How to use</h4>
          <p className="text-xs text-blue-200 leading-relaxed">
            Click "Start Call" and grant microphone permission. Speak naturally and the AI will respond with voice.
          </p>
        </div>

        {/* Connection Status */}
        <div className={`p-3 rounded-lg border backdrop-blur-md shadow-lg ${
          connected 
            ? 'bg-emerald-500/10 border-emerald-400/20' 
            : 'bg-white/5 border-white/10'
        }`}>
          <div className="flex items-center space-x-2">
            <div className={`w-2 h-2 rounded-full ${
              connected ? 'bg-emerald-400 animate-pulse' : 'bg-gray-500'
            }`} />
            <span className="text-xs font-medium text-gray-300">
              {connected ? 'Voice chat active' : 'Ready to connect'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
