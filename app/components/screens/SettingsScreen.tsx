import React from 'react';
import { AgentSettings, AVAILABLE_LANGUAGES, LanguageId } from '../../types';

interface SettingsScreenProps {
  openaiApiKey: string;
  setOpenaiApiKey: (key: string) => void;
  showApiKey: boolean;
  setShowApiKey: (show: boolean) => void;
  handleSaveApiKey: () => void;
  agentSettings: AgentSettings;
  setAgentSettings: (settings: AgentSettings) => void;
  pushLog: (message: string) => void;
}

export default function SettingsScreen({
  openaiApiKey,
  setOpenaiApiKey,
  showApiKey,
  setShowApiKey,
  handleSaveApiKey,
  agentSettings,
  setAgentSettings,
  pushLog
}: SettingsScreenProps) {
  
  const handleAgentSettingChange = (field: keyof AgentSettings, value: string | boolean) => {
    const newSettings = { ...agentSettings, [field]: value };
    setAgentSettings(newSettings);
    
    // Save to localStorage
    localStorage.setItem('agent-settings', JSON.stringify(newSettings));
    pushLog(`✅ Agent setting updated: ${field}`);
  };

  return (
    <div className="h-screen w-full flex flex-col bg-transparent">
      <div className="border-b border-gray-700/50 px-6 py-4 bg-gray-900/40 backdrop-blur-lg">
        <h2 className="text-lg font-semibold text-gray-100 drop-shadow-lg">Settings</h2>
        <p className="text-sm text-gray-400 mt-1">Configure your AI voice agent</p>
      </div>
      
      <div className="flex-1 p-6 overflow-auto">
        <div className="max-w-full space-y-8">
          
          {/* OpenAI API Key Section */}
          <div className="bg-white/5 backdrop-blur-md p-6 rounded-lg border border-white/10 shadow-lg">
            <h3 className="font-semibold text-gray-100 mb-4 drop-shadow-lg">OpenAI API Key</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-200 mb-2">
                  API Key
                </label>
                <div className="relative">
                  <input
                    type={showApiKey ? "text" : "password"}
                    value={openaiApiKey}
                    onChange={(e) => setOpenaiApiKey(e.target.value)}
                    placeholder="sk-..."
                    className="w-[93%] px-3 py-2 bg-black/20 backdrop-blur-sm border border-white/20 text-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder-gray-400"
                  />
                  <button
                    type="button"
                    onClick={() => setShowApiKey(!showApiKey)}
                    className="absolute inset-y-0 right-0 px-3 py-2 text-gray-400 hover:text-gray-200"
                  >
                    {showApiKey ? '🙈' : '👁️'}
                  </button>
                </div>
              </div>
              <button
                onClick={handleSaveApiKey}
                disabled={!openaiApiKey.trim()}
                className="w-full py-2 px-4 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors"
              >
                Save API Key
              </button>
              <p className="text-xs text-gray-400">
                Your API key is stored locally in your browser and never sent to our servers.
              </p>
            </div>
          </div>

          {/* Set Agent Section */}
          <div className="bg-white/5 backdrop-blur-md p-6 rounded-lg border border-white/10 shadow-lg">
            <h3 className="font-semibold text-gray-100 mb-4 drop-shadow-lg">Set Agent</h3>
            <div className="space-y-6">
              
              {/* Greeting Message */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="text-sm font-medium text-gray-200">
                    Greeting Message
                  </label>
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={agentSettings.greetingEnabled}
                      onChange={(e) => handleAgentSettingChange('greetingEnabled', e.target.checked)}
                      className="mr-2 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-600 rounded"
                    />
                    <span className="text-sm text-gray-300">Enable</span>
                  </label>
                </div>
                {agentSettings.greetingEnabled && (
                  <div className="space-y-2">
                    <textarea
                      value={agentSettings.greetingMessage}
                      onChange={(e) => handleAgentSettingChange('greetingMessage', e.target.value)}
                      placeholder="Hello! How can I assist you today?"
                      rows={3}
                      className="w-full px-3 py-2 border  bg-black/20 backdrop-blur-sm rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                    />
                    <p className="text-xs text-gray-500">
                      The agent will speak this message as soon as the connection is established.
                    </p>
                  </div>
                )}
              </div>

              {/* Language Restriction */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="text-sm font-medium text-gray-200">
                    Language to Start
                  </label>
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={agentSettings.languageRestrictionEnabled}
                      onChange={(e) => handleAgentSettingChange('languageRestrictionEnabled', e.target.checked)}
                      className="mr-2 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-600 rounded"
                    />
                    <span className="text-sm text-gray-300">Stick to this language</span>
                  </label>
                </div>
                {agentSettings.languageRestrictionEnabled && (
                  <div className="space-y-2">
                    <select
                      value={agentSettings.languageRestriction}
                      onChange={(e) => handleAgentSettingChange('languageRestriction', e.target.value)}
                      className="w-full px-3 py-2 border  bg-black/20 backdrop-blur-sm rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      {AVAILABLE_LANGUAGES.map(lang => (
                        <option key={lang.id} value={lang.id}>
                          {lang.name}
                        </option>
                      ))}
                    </select>
                    <p className="text-xs text-gray-500">
                      The agent will only respond in this language and ignore requests to switch languages.
                    </p>
                  </div>
                )}
              </div>

              {/* Agent Instructions (System Prompt) */}
              <div>
                <label className="block text-sm font-medium text-gray-200 mb-3">
                  Agent Instructions (System Prompt)
                </label>
                <div className="space-y-2">
                  <textarea
                    value={agentSettings.systemPrompt}
                    onChange={(e) => handleAgentSettingChange('systemPrompt', e.target.value)}
                    placeholder="You are a helpful voice assistant. Keep responses concise and conversational when speaking. Be friendly and helpful. Use a consistent, natural speaking voice throughout our conversation."
                    rows={6}
                    className="w-full px-3 py-2 border bg-black/20 backdrop-blur-sm rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  />
                  <p className="text-xs text-gray-500">
                    These instructions define how the agent behaves and responds. Be specific about the tone, style, and personality you want.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
