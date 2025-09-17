import React from 'react';
import { ActiveScreen } from '../../types';

interface LeftSidebarProps {
  activeScreen: ActiveScreen;
  setActiveScreen: (screen: ActiveScreen) => void;
}

export default function LeftSidebar({ activeScreen, setActiveScreen }: LeftSidebarProps) {
  return (
    <div className="h-screen w-full bg-gray-50 border-r border-gray-200 flex flex-col">
      <div className="p-6 border-b border-gray-200">
        <h1 className="text-xl font-bold text-gray-900">🎙️ Voice Agent</h1>
        <p className="text-sm text-gray-600 mt-1">AI-powered conversations</p>
      </div>
      
      <nav className="flex-1 p-4">
        <div className="space-y-2">
          <button
            onClick={() => setActiveScreen('preview')}
            className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${
              activeScreen === 'preview'
                ? 'bg-blue-100 text-blue-700 border border-blue-200'
                : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            <div className="flex items-center space-x-3">
              <span>👁️</span>
              <span className="font-medium">Preview</span>
            </div>
          </button>
          
          <button
            onClick={() => setActiveScreen('settings')}
            className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${
              activeScreen === 'settings'
                ? 'bg-blue-100 text-blue-700 border border-blue-200'
                : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            <div className="flex items-center space-x-3">
              <span>⚙️</span>
              <span className="font-medium">Settings</span>
            </div>
          </button>
          
          <button
            onClick={() => setActiveScreen('test')}
            disabled={true}
            className="w-full text-left px-4 py-3 rounded-lg text-gray-400 cursor-not-allowed"
          >
            <div className="flex items-center space-x-3">
              <span>🧪</span>
              <span className="font-medium">Test</span>
              <span className="text-xs">(Coming Soon)</span>
            </div>
          </button>
        </div>
      </nav>
    </div>
  );
}
