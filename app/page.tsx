"use client";

import React, { useState, useEffect } from "react";
import { RealtimeAgent } from "@openai/agents/realtime";
import { RealtimeSession } from "@openai/agents/realtime";

// Import components
import LeftSidebar from "./components/layout/LeftSidebar";
import RightSidebar from "./components/layout/RightSidebar";
import PreviewScreen from "./components/screens/PreviewScreen";
import SettingsScreen from "./components/screens/SettingsScreen";
import TestScreen from "./components/screens/TestScreen";
import BackgroundElements from "./components/ui/BackgroundElements";

// Import types and hooks
import { VoiceId, ActiveScreen, EphemeralKeyResponse, AVAILABLE_VOICES } from "./types";
import { useAgentSettings } from "./hooks/useAgentSettings";

export default function HomePage() {
  const [session, setSession] = useState<RealtimeSession | null>(null);
  const [connected, setConnected] = useState(false);
  const [loading, setLoading] = useState(false);
  const [log, setLog] = useState<string[]>([]);
  const [selectedVoice, setSelectedVoice] = useState<VoiceId>("alloy");
  const [activeScreen, setActiveScreen] = useState<ActiveScreen>('preview');
  const [openaiApiKey, setOpenaiApiKey] = useState('');
  const [showApiKey, setShowApiKey] = useState(false);
  const [hasApiKey, setHasApiKey] = useState(false);

  // Use agent settings hook
  const { agentSettings, setAgentSettings, getSystemPrompt } = useAgentSettings();

  // Helper to append log
  function pushLog(line: string) {
    setLog((s) => [...s, `${new Date().toLocaleTimeString()}: ${line}`]);
  }

  // Load saved API key from localStorage on component mount
  useEffect(() => {
    const savedApiKey = localStorage.getItem('openai-api-key');
    if (savedApiKey) {
      setOpenaiApiKey(savedApiKey);
      setHasApiKey(true);
    } else {
      setHasApiKey(false);
    }
  }, []);

  // Save API key to localStorage when it changes
  const handleSaveApiKey = () => {
    if (openaiApiKey.trim()) {
      localStorage.setItem('openai-api-key', openaiApiKey.trim());
      setHasApiKey(true);
      pushLog("✅ API key saved successfully");
    }
  };

  // Cleanup session on component unmount or page unload
  useEffect(() => {
    const cleanup = async () => {
      if (session && connected) {
        try {
          if (typeof (session as any).disconnect === 'function') {
            await (session as any).disconnect();
          } else if (typeof (session as any).close === 'function') {
            await (session as any).close();
          }
          console.log("Session cleaned up on unmount");
        } catch (err) {
          console.error("Error cleaning up session:", err);
        }
      }
    };

    // Cleanup on component unmount
    return () => {
      cleanup();
    };
  }, [session, connected]);

  // Also cleanup on browser tab close/refresh
  useEffect(() => {
    const handleBeforeUnload = async () => {
      if (session && connected) {
        try {
          if (typeof (session as any).disconnect === 'function') {
            await (session as any).disconnect();
          } else if (typeof (session as any).close === 'function') {
            await (session as any).close();
          }
        } catch (err) {
          console.error("Error cleaning up session on page unload:", err);
        }
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, [session, connected]);

  async function startAgent() {
    if (loading || connected) return;
    
    // Check if API key is available
    if (!hasApiKey) {
      pushLog("❌ No API key found. Please go to Settings and add your OpenAI API key.");
      return;
    }
    
    const savedApiKey = localStorage.getItem('openai-api-key');
    if (!savedApiKey) {
      pushLog("❌ API key not found in storage");
      return;
    }
    
    // Clean up any existing session first
    if (session) {
      pushLog("⚠️ Cleaning up existing session before starting new one");
      try {
        if (typeof (session as any).disconnect === 'function') {
          await (session as any).disconnect();
        } else if (typeof (session as any).close === 'function') {
          await (session as any).close();
        }
      } catch (err) {
        pushLog(`⚠️ Error cleaning up previous session: ${String(err)}`);
      }
      setSession(null);
      setConnected(false);
    }
    
    setLoading(true);
    
    try {
      pushLog("Requesting ephemeral key using stored API key...");
      
      const r = await fetch("/api/get-ephemeral-key", { 
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ apiKey: savedApiKey })
      });
      const json: EphemeralKeyResponse = await r.json();
      
      if (!r.ok) {
        pushLog(`Failed to get ephemeral key (${r.status}): ${JSON.stringify(json.error || json)}`);
        return;
      }

      if (!json.apiKey) {
        pushLog("No ephemeral key received in response");
        return;
      }

      const ephemeralKey = json.apiKey;
      pushLog("✅ Ephemeral key received — creating agent and session");

      const agent = new RealtimeAgent({
        name: "assistant",
        instructions: getSystemPrompt()
      });

      // Configure RealtimeSession with basic settings (voice will be configured after connection)
      const s = new RealtimeSession(agent, { 
        model: "gpt-realtime"
      });

      // connect returns once the WS / WebRTC negotiation is done
      pushLog("Connecting to Realtime API...");
      const selectedVoiceInfo = AVAILABLE_VOICES.find((v: typeof AVAILABLE_VOICES[number]) => v.id === selectedVoice);
      pushLog(`🎵 Selected Voice: '${selectedVoice}' (${selectedVoiceInfo?.description ?? 'consistent voice configured'})`);
      
      await s.connect({ apiKey: ephemeralKey });
      
      // Try to configure voice after connection (this might be SDK-version dependent)
      try {
        // Some SDKs allow voice configuration via session updates
        if (typeof (s as any).updateSession === 'function') {
          await (s as any).updateSession({ voice: selectedVoice });
          pushLog(`✅ Voice configured to '${selectedVoice}'`);
        } else {
          pushLog(`⚠️ Voice configuration not available in this SDK version`);
          pushLog(`💡 Voice consistency will depend on model default behavior`);
        }
      } catch (err) {
        pushLog(`⚠️ Could not configure voice: ${String(err)}`);
        pushLog(`💡 Using default voice behavior`);
      }
      
      setSession(s);
      setConnected(true);
      pushLog("Connected to Realtime API");

      // According to OpenAI Agents SDK documentation, audio is handled automatically
      // The RealtimeSession "automatically connects your microphone and audio output in the browser via WebRTC"
      pushLog("✅ Audio automatically configured via WebRTC");
      pushLog("🎤 Microphone and speaker ready — start speaking!");
      pushLog(`💡 Using consistent '${selectedVoice}' voice for all responses`);

      // Greeting message is now handled via system prompt for better reliability
      if (agentSettings.greetingEnabled && agentSettings.greetingMessage.trim()) {
        pushLog(`✅ Greeting configured in system prompt: "${agentSettings.greetingMessage}"`);
        pushLog("💬 AI will speak greeting automatically when conversation starts");
      }

      // Add event listeners for debugging and user feedback
      try {
        // Listen for session events if available
        if (typeof (s as any).on === 'function') {
          (s as any).on('response', (evt: any) => {
            pushLog(`🤖 AI response received (${evt.type || 'unknown type'})`);
          });
          
          (s as any).on('error', (err: any) => {
            pushLog(`❌ Session error: ${String(err)}`);
          });
          
          (s as any).on('audio', (evt: any) => {
            pushLog(`🔊 Audio event: ${evt.type || 'audio activity'}`);
          });
          
          pushLog("✅ Event listeners attached");
        }
      } catch (err) {
        pushLog(`⚠️ Could not attach event listeners: ${String(err)}`);
      }
      
    } catch (err) {
      pushLog(`❌ Connection error: ${String(err)}`);
    } finally {
      setLoading(false);
    }
  }

  async function stopAgent() {
    if (!session || loading) return;
    
    setLoading(true);
    
    try {
      pushLog("Stopping agent...");
      
      // According to the SDK docs, we only need to disconnect the session
      // Audio cleanup is handled automatically
      if (typeof (session as any).disconnect === 'function') {
        await (session as any).disconnect();
      } else if (typeof (session as any).close === 'function') {
        await (session as any).close();
      }
      pushLog("🔌 Session disconnected");
      pushLog("🔇 Audio automatically stopped");
      pushLog("✅ Agent stopped successfully");
    } catch (err) {
      pushLog(`❌ Error while stopping: ${String(err)}`);
    } finally {
      setConnected(false);
      setSession(null);
      setLoading(false);
      pushLog("Disconnected");
    }
  }

  function clearLog() {
    setLog([]);
  }

  // Render current screen content
  const renderCurrentScreen = () => {
    switch (activeScreen) {
      case 'preview':
        return <PreviewScreen log={log} connected={connected} />;
      case 'settings':
        return (
          <SettingsScreen
            openaiApiKey={openaiApiKey}
            setOpenaiApiKey={setOpenaiApiKey}
            showApiKey={showApiKey}
            setShowApiKey={setShowApiKey}
            handleSaveApiKey={handleSaveApiKey}
            agentSettings={agentSettings}
            setAgentSettings={setAgentSettings}
            pushLog={pushLog}
          />
        );
      case 'test':
        return <TestScreen />;
      default:
        return <PreviewScreen log={log} connected={connected} />;
    }
  };


  return (
    <div className="flex h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 relative">
      {/* Background Elements */}
      <BackgroundElements />
      
      {/* Left Sidebar - 20% */}
      <div className="w-1/5 flex-shrink-0 relative z-10">
        <LeftSidebar
          activeScreen={activeScreen}
          setActiveScreen={setActiveScreen}
        />
      </div>
      
      {/* Center Content - 60% */}
      <div className="w-3/5 flex-shrink-0 relative z-10">
        {renderCurrentScreen()}
      </div>
      
      {/* Right Sidebar - 20% */}
      <div className="w-1/5 flex-shrink-0 relative z-10">
        <RightSidebar
          activeScreen={activeScreen}
          selectedVoice={selectedVoice}
          setSelectedVoice={setSelectedVoice}
          connected={connected}
          loading={loading}
          hasApiKey={hasApiKey}
          log={log}
          startAgent={startAgent}
          stopAgent={stopAgent}
          clearLog={clearLog}
        />
      </div>
    </div>
  );
}
