"use client";

import { useState, useEffect } from "react";
import ThreeScene from "@/components/ThreeScene";
import { isWebGLSupported, getWebGLErrorMessage } from "@/utils/webgl";

export default function SimplifiedHome() {
  const [webglSupported, setWebglSupported] = useState<boolean | null>(null);

  useEffect(() => {
    setWebglSupported(isWebGLSupported());
  }, []);

  if (webglSupported === null) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-lg">Loading 3D Environment...</p>
        </div>
      </div>
    );
  }

  if (!webglSupported) {
    return (
      <div className="min-h-screen bg-red-50 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto p-6">
          <div className="text-red-600 text-6xl mb-4">⚠️</div>
          <h1 className="text-2xl font-bold text-red-800 mb-4">
            WebGL Not Supported
          </h1>
          <p className="text-red-700">{getWebGLErrorMessage()}</p>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-background">
      <ThreeScene modelPath="/10CITIES ANIM.glb" className="w-full h-screen" />
    </main>
  );
}
