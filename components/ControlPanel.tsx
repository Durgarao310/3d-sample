"use client";

import { useState } from "react";

interface ControlPanelProps {
  onModelChange?: (modelPath: string) => void;
  onAnimationToggle?: (playing: boolean) => void;
  onResetCamera?: () => void;
}

export default function ControlPanel({
  onModelChange,
  onAnimationToggle,
  onResetCamera,
}: ControlPanelProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isAnimationPlaying, setIsAnimationPlaying] = useState(true);

  const models = [{ name: "Cities Animation", path: "/10CITIES ANIM.glb" }];

  const handleAnimationToggle = () => {
    const newState = !isAnimationPlaying;
    setIsAnimationPlaying(newState);
    onAnimationToggle?.(newState);
  };

  return (
    <div className="absolute bottom-4 right-4 z-20">
      <div
        className={`bg-black/20 backdrop-blur-sm text-white rounded-lg transition-all duration-300 ${
          isExpanded ? "p-4 min-w-64" : "p-2"
        }`}
      >
        {/* Collapse/Expand Button */}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-full flex items-center justify-between text-sm font-medium mb-2"
        >
          <span>Controls</span>
          <span
            className={`transform transition-transform ${
              isExpanded ? "rotate-180" : ""
            }`}
          >
            ▼
          </span>
        </button>

        {isExpanded && (
          <div className="space-y-3">
            {/* Model Selection */}
            <div>
              <label className="block text-xs opacity-70 mb-1">Model</label>
              <select
                className="w-full bg-white/10 border border-white/20 rounded px-2 py-1 text-sm"
                onChange={(e) => onModelChange?.(e.target.value)}
                defaultValue={models[0].path}
              >
                {models.map((model) => (
                  <option
                    key={model.path}
                    value={model.path}
                    className="bg-black"
                  >
                    {model.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Animation Controls */}
            <div>
              <label className="block text-xs opacity-70 mb-1">Animation</label>
              <button
                onClick={handleAnimationToggle}
                className={`w-full px-3 py-1 rounded text-sm font-medium transition-colors ${
                  isAnimationPlaying
                    ? "bg-green-500/20 text-green-300 border border-green-500/30"
                    : "bg-red-500/20 text-red-300 border border-red-500/30"
                }`}
              >
                {isAnimationPlaying ? "⏸️ Pause" : "▶️ Play"}
              </button>
            </div>

            {/* Camera Reset */}
            <div>
              <button
                onClick={onResetCamera}
                className="w-full px-3 py-1 bg-blue-500/20 text-blue-300 border border-blue-500/30 rounded text-sm font-medium hover:bg-blue-500/30 transition-colors"
              >
                🎯 Reset Camera
              </button>
            </div>

            {/* Instructions */}
            <div className="text-xs opacity-60 pt-2 border-t border-white/10">
              <div>🖱️ Left click + drag: Orbit</div>
              <div>🖱️ Right click + drag: Pan</div>
              <div>🎡 Mouse wheel: Zoom</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
