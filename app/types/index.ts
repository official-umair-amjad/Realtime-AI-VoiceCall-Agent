// Available OpenAI Realtime API voices
export const AVAILABLE_VOICES = [
  { id: "alloy", name: "Alloy (Default)", description: "Neutral, balanced voice" },
  { id: "echo", name: "Echo", description: "Clear and articulate" },
  { id: "fable", name: "Fable", description: "Warm and expressive" },
  { id: "onyx", name: "Onyx", description: "Deep and rich" },
  { id: "nova", name: "Nova", description: "Bright and energetic" },
  { id: "shimmer", name: "Shimmer", description: "Soft and gentle" }
] as const;

export type VoiceId = typeof AVAILABLE_VOICES[number]['id'];
export type ActiveScreen = 'preview' | 'settings' | 'test';

export interface EphemeralKeyResponse {
  apiKey?: string;
  error?: any;
}

export interface AgentSettings {
  greetingMessage: string;
  greetingEnabled: boolean;
  languageRestriction: string;
  languageRestrictionEnabled: boolean;
  systemPrompt: string;
}

export interface AppState {
  session: any | null;
  connected: boolean;
  loading: boolean;
  log: string[];
  selectedVoice: VoiceId;
  activeScreen: ActiveScreen;
  openaiApiKey: string;
  showApiKey: boolean;
  hasApiKey: boolean;
  agentSettings: AgentSettings;
}

// Available languages for language restriction
export const AVAILABLE_LANGUAGES = [
  { id: "en", name: "English" },
  { id: "ar", name: "Arabic" },
  { id: "es", name: "Spanish" },
  { id: "fr", name: "French" },
  { id: "de", name: "German" },
  { id: "it", name: "Italian" },
  { id: "pt", name: "Portuguese" },
  { id: "ru", name: "Russian" },
  { id: "ja", name: "Japanese" },
  { id: "ko", name: "Korean" },
  { id: "zh", name: "Chinese" }
] as const;

export type LanguageId = typeof AVAILABLE_LANGUAGES[number]['id'];
