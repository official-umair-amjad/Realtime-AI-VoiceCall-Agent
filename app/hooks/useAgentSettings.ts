import { useState, useEffect } from 'react';
import { AgentSettings } from '../types';

const defaultAgentSettings: AgentSettings = {
  greetingMessage: "Hello! How can I assist you today?",
  greetingEnabled: false,
  languageRestriction: "en",
  languageRestrictionEnabled: false,
  systemPrompt: "You are a helpful voice assistant. Keep responses concise and conversational when speaking. Be friendly and helpful. Use a consistent, natural speaking voice throughout our conversation."
};

export function useAgentSettings() {
  const [agentSettings, setAgentSettings] = useState<AgentSettings>(defaultAgentSettings);

  // Load settings from localStorage on mount
  useEffect(() => {
    const savedSettings = localStorage.getItem('agent-settings');
    if (savedSettings) {
      try {
        const parsed = JSON.parse(savedSettings);
        setAgentSettings({ ...defaultAgentSettings, ...parsed });
      } catch (error) {
        console.error('Error parsing saved agent settings:', error);
        setAgentSettings(defaultAgentSettings);
      }
    }
  }, []);

  // Save settings to localStorage whenever they change
  const updateAgentSettings = (newSettings: AgentSettings) => {
    setAgentSettings(newSettings);
    localStorage.setItem('agent-settings', JSON.stringify(newSettings));
  };

  // Generate system prompt with language restriction and greeting if enabled
  const getSystemPrompt = () => {
    let prompt = agentSettings.systemPrompt;
    
    // Add greeting instruction if enabled
    if (agentSettings.greetingEnabled && agentSettings.greetingMessage.trim()) {
      prompt += ` GREETING BEHAVIOR: When a conversation starts, immediately speak this greeting message: "${agentSettings.greetingMessage}". After speaking the greeting, wait for the user to respond and continue the conversation normally. Do not wait for user input before speaking the greeting.`;
    }
    
    if (agentSettings.languageRestrictionEnabled) {
      const languageNames: { [key: string]: string } = {
        en: "English",
        es: "Spanish", 
        fr: "French",
        de: "German",
        it: "Italian",
        pt: "Portuguese",
        ru: "Russian",
        ja: "Japanese",
        ko: "Korean",
        zh: "Chinese"
      };
      
      const languageName = languageNames[agentSettings.languageRestriction] || "English";
      prompt += ` LANGUAGE REQUIREMENT: You must ONLY respond in ${languageName}. Do not switch to any other language, even if the user requests it. Politely decline any requests to use other languages and continue the conversation in ${languageName}.`;
    }
    
    return prompt;
  };

  return {
    agentSettings,
    setAgentSettings: updateAgentSettings,
    getSystemPrompt
  };
}
