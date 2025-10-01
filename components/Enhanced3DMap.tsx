"use client";

import { useState, useCallback } from "react";
import ThreeScene from "@/components/ThreeScene";
import ControlPanel from "@/components/ControlPanel";
import { isWebGLSupported, getWebGLErrorMessage } from "@/utils/webgl";
import { useEffect } from "react";

export default function Enhanced3DMap() {
  const [webglSupported, setWebglSupported] = useState<boolean | null>(null);
  const [currentModel, setCurrentModel] = useState("/10CITIES ANIM.glb");
  const [animationPlaying, setAnimationPlaying] = useState(true);

  useEffect(() => {
    setWebglSupported(isWebGLSupported());
  }, []);

  const handleModelChange = useCallback((modelPath: string) => {
    setCurrentModel(modelPath);
  }, []);

  const handleAnimationToggle = useCallback((playing: boolean) => {
    setAnimationPlaying(playing);
    // This would be passed to the ThreeScene component to control animations
  }, []);

  const handleCameraReset = useCallback(() => {
    // This would trigger a camera reset in the ThreeScene component
    console.log("Reset camera");
  }, []);

  if (webglSupported === null) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto mb-6"></div>
          <h2 className="text-2xl font-semibold text-gray-800 mb-2">
            Loading 3D Environment
          </h2>
          <p className="text-gray-600">
            Preparing your interactive experience...
          </p>
        </div>
      </div>
    );
  }

  if (!webglSupported) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 to-pink-50 flex items-center justify-center">
        <div className="text-center max-w-lg mx-auto p-8 bg-white rounded-xl shadow-lg">
          <div className="text-red-500 text-8xl mb-6">⚠️</div>
          <h1 className="text-3xl font-bold text-red-800 mb-4">
            WebGL Not Supported
          </h1>
          <p className="text-red-700 mb-6">{getWebGLErrorMessage()}</p>
          <div className="text-sm text-gray-600">
            <p className="mb-2">To use this application, you need:</p>
            <ul className="list-disc text-left max-w-sm mx-auto space-y-1">
              <li>A modern web browser (Chrome, Firefox, Safari, Edge)</li>
              <li>Hardware acceleration enabled</li>
              <li>Updated graphics drivers</li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-background relative">
      {/* Header */}
      <header className="absolute top-0 left-0 right-0 z-30 bg-gradient-to-b from-black/20 to-transparent">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-2xl font-bold text-white drop-shadow-lg">
            3D Interactive Maps
          </h1>
          <p className="text-sm text-white/80 drop-shadow">
            Explore animated 3D environments with Three.js
          </p>
        </div>
      </header>

      {/* 3D Scene */}
      <ThreeScene modelPath={currentModel} className="w-full h-screen" />

      {/* Control Panel */}
      <ControlPanel
        onModelChange={handleModelChange}
        onAnimationToggle={handleAnimationToggle}
        onResetCamera={handleCameraReset}
      />

      {/* Footer */}
      <footer className="absolute bottom-0 left-0 right-0 z-10 bg-gradient-to-t from-black/20 to-transparent">
        <div className="container mx-auto px-4 py-3">
          <div className="flex justify-between items-center text-xs text-white/70">
            <div>Built with Three.js & Next.js</div>
            <div>Based on Three.js Keyframes Animation Example</div>
          </div>
        </div>
      </footer>
    </main>
  );
}
