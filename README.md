# 3D Interactive Maps

A Next.js application featuring interactive 3D maps built with Three.js, inspired by the Three.js keyframes animation example.

## Features

- **3D Model Loading**: Loads and displays 3D GLB/GLTF models with animations
- **Animation Keyframes**: Supports Three.js animation mixer with keyframe animations
- **Interactive Controls**: Orbit controls for mouse/touch interaction
- **WebGL Fallback**: Automatic fallback for unsupported browsers
- **Responsive Design**: Adapts to different screen sizes
- **Loading States**: Visual feedback during model loading
- **Error Handling**: Graceful fallback to simple animated scene if model fails to load

## Technology Stack

- **Next.js 14** - React framework with App Router
- **Three.js** - 3D graphics library
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **React Three Fiber** - React renderer for Three.js

## Getting Started

### Prerequisites

- Node.js 18+ and npm/pnpm
- Modern browser with WebGL support

### Installation

1. Clone the repository:
   ```bash
   git clone <your-repo-url>
   cd 3d-maps
   ```

2. Install dependencies:
   ```bash
   npm install
   # or
   pnpm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   # or
   pnpm dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
3d-maps/
├── app/
│   ├── globals.css          # Global styles with Three.js specific CSS
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Main page component
├── components/
│   ├── Loading.tsx          # Loading component
│   └── ThreeScene.tsx       # Main 3D scene component
├── utils/
│   ├── webgl.ts             # WebGL support detection
│   └── threeHelpers.ts      # Three.js utility classes
├── public/
│   └── 10CITIES ANIM.glb    # 3D model file
└── README.md
```

## Key Components

### ThreeScene Component
The main component that renders the 3D scene with:
- WebGL renderer setup
- Scene lighting and environment
- GLTF/GLB model loading
- Animation mixer for keyframe animations
- Orbit controls for interaction
- Responsive canvas sizing

### Animation System
Based on the Three.js keyframes animation example:
- Uses `THREE.AnimationMixer` for animation playback
- Supports multiple animation clips
- Automatic animation loop with clock-based timing
- Smooth animation blending

## Usage

### Basic Implementation

```tsx
import ThreeScene from '@/components/ThreeScene';

export default function MyPage() {
  return (
    <ThreeScene 
      modelPath="/your-model.glb"
      className="w-full h-screen"
    />
  );
}
```

### Custom Models
Place your GLB/GLTF files in the `public/` directory and reference them:

```tsx
<ThreeScene modelPath="/my-custom-model.glb" />
```

## Browser Support

- Chrome 51+
- Firefox 54+
- Safari 10+
- Edge 12+

WebGL support is automatically detected, with graceful fallback for unsupported browsers.

## Performance Considerations

- Models are loaded asynchronously with progress feedback
- Three.js resources are properly disposed of on component unmount
- Optimized rendering loop with requestAnimationFrame
- Shadow mapping and tone mapping for enhanced visuals

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Acknowledgments

- Based on the Three.js WebGL Animation Keyframes example
- Uses the "Littlest Tokyo" model concept for reference
- Built with Next.js and React Three Fiber ecosystem
