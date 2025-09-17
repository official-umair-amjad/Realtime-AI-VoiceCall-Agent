import React from 'react';

interface PreviewScreenProps {
  log: string[];
  connected: boolean;
}

export default function PreviewScreen({ log, connected }: PreviewScreenProps) {
  return (
    <div className="h-screen w-full flex flex-col bg-white">
      <div className="border-b border-gray-200 px-6 py-4">
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-semibold text-gray-900">Activity Log</h2>
          <span className={`text-sm font-medium px-3 py-1 rounded-full ${
            connected 
              ? 'bg-green-100 text-green-700' 
              : 'bg-gray-100 text-gray-700'
          }`}>
            {connected ? '🟢 Connected' : '🔴 Disconnected'}
          </span>
        </div>
      </div>
      
      <div className="flex-1 p-6 overflow-hidden">
        <div className="h-full bg-gray-50 rounded-lg border border-gray-200 p-4 overflow-auto">
          {log.length === 0 ? (
            <div className="h-full flex items-center justify-center">
              <div className="text-center text-gray-500">
                <div className="text-4xl mb-4">💬</div>
                <p>No activity yet.</p>
                <p className="text-sm">Start talking to see the conversation log.</p>
              </div>
            </div>
          ) : (
            <div className="space-y-2">
              {log.map((l, i) => (
                <div 
                  key={i} 
                  className={`text-sm font-mono px-3 py-2 rounded ${
                    l.includes("❌") ? "bg-red-50 text-red-700" : 
                    l.includes("✅") ? "bg-green-50 text-green-700" : 
                    "bg-white text-gray-700"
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
