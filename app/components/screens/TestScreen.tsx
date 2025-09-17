import React from 'react';

export default function TestScreen() {
  return (
    <div className="h-screen w-full flex flex-col bg-white">
      <div className="border-b border-gray-200 px-6 py-4">
        <h2 className="text-lg font-semibold text-gray-900">Test</h2>
        <p className="text-sm text-gray-600 mt-1">Test and debug your voice agent</p>
      </div>
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center text-gray-500">
          <div className="text-4xl mb-4">🚧</div>
          <p className="text-lg mb-2">Coming Soon</p>
          <p className="text-sm">Advanced testing features will be available here</p>
        </div>
      </div>
    </div>
  );
}
