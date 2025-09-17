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
      <div className="h-screen w-full bg-gray-50 border-l border-gray-200 flex items-center justify-center">
        <div className="text-center text-gray-400">
          <div className="text-2xl mb-2">🔧</div>
          <p className="text-sm">No tools available</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen w-full bg-gray-50 border-l border-gray-200 flex flex-col">
      <div className="p-4 border-b border-gray-200">
        <h3 className="font-semibold text-gray-900">Tools</h3>
        <p className="text-xs text-gray-600 mt-1">Voice controls</p>
      </div>
      
      <div className="flex-1 p-4 space-y-4">
        {/* Voice Selection */}
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            🎵 Voice
          </label>
          <select 
            value={selectedVoice}
            onChange={(e) => setSelectedVoice(e.target.value as VoiceId)}
            disabled={connected || loading}
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
          >
            {AVAILABLE_VOICES.map(voice => (
              <option key={voice.id} value={voice.id}>
                {voice.name}
              </option>
            ))}
          </select>
          {connected && (
            <p className="text-xs text-gray-500 mt-1">
              Locked during session
            </p>
          )}
        </div>

        {/* API Key Status */}
        <div className="bg-white p-3 rounded-lg border border-gray-200">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-700">API Key</span>
            <span className={`text-xs px-2 py-1 rounded-full ${
              hasApiKey 
                ? 'bg-green-100 text-green-700' 
                : 'bg-red-100 text-red-700'
            }`}>
              {hasApiKey ? 'Set' : 'Missing'}
            </span>
          </div>
          {!hasApiKey && (
            <p className="text-xs text-gray-500 mt-1">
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
              className="w-full py-3 px-4 bg-green-400 text-white rounded-lg hover:bg-green-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors font-medium"
            >
              {loading ? "Connecting..." : "Test Call"}
            </button>
          ) : (
            <button 
              onClick={stopAgent}
              disabled={loading}
              className="w-full py-3 px-4 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors font-medium"
            >
              {loading ? "🔄 Stopping..." : "⏹️ Stop"}
            </button>
          )}
          
          {log.length > 0 && (
            <button 
              onClick={clearLog}
              className="w-full py-2 px-4 bg-white text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm"
            >
              🗑️ Clear Log
            </button>
          )}
        </div>

        {/* Usage Instructions */}
        <div className="bg-blue-50 p-4 rounded-lg border border-blue-200 mt-6">
          <h4 className="text-sm font-medium text-blue-900 mb-2">💡 How to use</h4>
          <p className="text-xs text-blue-800 leading-relaxed">
            Click "Test Call" and grant microphone permission. Speak naturally and the AI will respond with voice.
          </p>
        </div>
      </div>
    </div>
  );
}
