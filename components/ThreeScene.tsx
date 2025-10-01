"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";
import Loading from "./Loading";

interface ThreeSceneProps {
  modelPath?: string;
  className?: string;
}

export default function ThreeScene({
  modelPath = "/10CITIES ANIM.glb",
  className = "w-full h-screen",
}: ThreeSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const sceneRef = useRef<{
    scene?: THREE.Scene;
    renderer?: THREE.WebGLRenderer;
    mixer?: THREE.AnimationMixer;
    controls?: OrbitControls;
    cleanup?: () => void;
  }>({});

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    let mixer: THREE.AnimationMixer | undefined;
    let animationId: number;

    // Clock for animation timing
    const clock = new THREE.Clock();

    // Create renderer
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
    });
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1;
    container.appendChild(renderer.domElement);

    // Create PMREM generator for environment
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    pmremGenerator.compileEquirectangularShader();

    // Create scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xbfe3dd);
    scene.environment = pmremGenerator.fromScene(
      new RoomEnvironment(),
      0.04
    ).texture;

    // Create camera
    const camera = new THREE.PerspectiveCamera(
      40,
      container.clientWidth / container.clientHeight,
      1,
      100
    );
    camera.position.set(5, 2, 8);

    // Create controls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(0, 0.5, 0);
    controls.update();
    controls.enablePan = false;
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;

    // Add lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(10, 10, 5);
    directionalLight.castShadow = true;
    directionalLight.shadow.mapSize.width = 2048;
    directionalLight.shadow.mapSize.height = 2048;
    scene.add(directionalLight);

    // Load model
    const dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath("/draco/");

    const loader = new GLTFLoader();
    loader.setDRACOLoader(dracoLoader);

    loader.load(
      modelPath,
      function (gltf) {
        const model = gltf.scene;

        // Scale and position the model
        model.position.set(0, 0, 0);
        model.scale.set(0.01, 0.01, 0.01);

        // Enable shadows
        model.traverse((child) => {
          if (child instanceof THREE.Mesh) {
            child.castShadow = true;
            child.receiveShadow = true;
          }
        });

        scene.add(model);

        // Setup animation mixer
        if (gltf.animations && gltf.animations.length > 0) {
          mixer = new THREE.AnimationMixer(model);

          // Play all animations
          gltf.animations.forEach((clip) => {
            if (mixer) {
              const action = mixer.clipAction(clip);
              action.play();
            }
          });
        }

        setIsLoading(false);
        // Start the animation loop
        animate();
      },
      function (progress) {
        console.log(
          "Loading progress:",
          (progress.loaded / progress.total) * 100 + "%"
        );
      },
      function (error) {
        console.error("Error loading model:", error);
        setError("Failed to load 3D model. Using fallback scene.");
        // Fallback: create a simple animated cube if model fails to load
        createFallbackScene();
      }
    );

    // Fallback scene with animated cube
    function createFallbackScene() {
      const geometry = new THREE.BoxGeometry(1, 1, 1);
      const material = new THREE.MeshStandardMaterial({ color: 0x00ff00 });
      const cube = new THREE.Mesh(geometry, material);
      cube.castShadow = true;
      scene.add(cube);

      // Animate the cube
      const animateCube = () => {
        cube.rotation.x += 0.01;
        cube.rotation.y += 0.01;
      };

      const fallbackAnimate = () => {
        animationId = requestAnimationFrame(fallbackAnimate);
        animateCube();
        controls.update();
        renderer.render(scene, camera);
      };

      setIsLoading(false);
      fallbackAnimate();
    }

    // Animation loop
    function animate() {
      animationId = requestAnimationFrame(animate);

      const delta = clock.getDelta();

      if (mixer) {
        mixer.update(delta);
      }

      controls.update();
      renderer.render(scene, camera);
    }

    // Handle window resize
    function handleResize() {
      if (!containerRef.current) return;

      const width = containerRef.current.clientWidth;
      const height = containerRef.current.clientHeight;

      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    }

    window.addEventListener("resize", handleResize);

    // Store references for cleanup
    sceneRef.current = {
      scene,
      renderer,
      mixer,
      controls,
      cleanup: () => {
        cancelAnimationFrame(animationId);
        window.removeEventListener("resize", handleResize);

        // Dispose of Three.js resources
        scene.traverse((object) => {
          if (object instanceof THREE.Mesh) {
            object.geometry?.dispose();
            if (Array.isArray(object.material)) {
              object.material.forEach((material) => material.dispose());
            } else {
              object.material?.dispose();
            }
          }
        });

        renderer.dispose();
        pmremGenerator.dispose();

        if (mixer) {
          mixer.stopAllAction();
        }

        if (
          containerRef.current &&
          renderer.domElement.parentNode === containerRef.current
        ) {
          containerRef.current.removeChild(renderer.domElement);
        }
      },
    };

    return () => {
      sceneRef.current.cleanup?.();
    };
  }, [modelPath]);

  return (
    <div
      ref={containerRef}
      className={`${className} three-container`}
      style={{ position: "relative", overflow: "hidden" }}
    >
      {isLoading && <Loading message="Loading 3D scene..." />}

      <div className="ui-overlay">
        <div className="absolute top-4 left-4 z-10 bg-black/20 text-white p-2 rounded text-sm font-mono">
          <div>3D Interactive Map</div>
          <div className="text-xs opacity-70">
            Use mouse to orbit • Wheel to zoom
          </div>
          {error && (
            <div className="text-xs text-yellow-300 mt-1">⚠️ {error}</div>
          )}
        </div>
      </div>
    </div>
  );
}
