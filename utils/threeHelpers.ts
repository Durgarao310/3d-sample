import * as THREE from 'three';

export class AnimationManager {
  private mixer?: THREE.AnimationMixer;
  private actions: THREE.AnimationAction[] = [];

  constructor(object: THREE.Object3D) {
    this.mixer = new THREE.AnimationMixer(object);
  }

  addAnimation(clip: THREE.AnimationClip, options?: {
    loop?: THREE.AnimationActionLoopStyles;
    weight?: number;
    timeScale?: number;
  }): THREE.AnimationAction {
    if (!this.mixer) throw new Error('Mixer not initialized');

    const action = this.mixer.clipAction(clip);
    
    if (options?.loop !== undefined) {
      action.setLoop(options.loop, Infinity);
    }
    
    if (options?.weight !== undefined) {
      action.weight = options.weight;
    }
    
    if (options?.timeScale !== undefined) {
      action.timeScale = options.timeScale;
    }

    this.actions.push(action);
    return action;
  }

  playAll(): void {
    this.actions.forEach(action => action.play());
  }

  stopAll(): void {
    this.actions.forEach(action => action.stop());
  }

  pauseAll(): void {
    this.actions.forEach(action => action.paused = true);
  }

  resumeAll(): void {
    this.actions.forEach(action => action.paused = false);
  }

  update(deltaTime: number): void {
    if (this.mixer) {
      this.mixer.update(deltaTime);
    }
  }

  dispose(): void {
    this.stopAll();
    this.actions = [];
    this.mixer = undefined;
  }
}

export class SceneManager {
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private renderer: THREE.WebGLRenderer;
  private animationManager?: AnimationManager;

  constructor(container: HTMLElement) {
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(
      40, 
      container.clientWidth / container.clientHeight, 
      1, 
      100
    );
    this.renderer = new THREE.WebGLRenderer({ antialias: true });
    
    this.setupRenderer(container);
    this.setupScene();
    this.setupCamera();
  }

  private setupRenderer(container: HTMLElement): void {
    this.renderer.setPixelRatio(window.devicePixelRatio);
    this.renderer.setSize(container.clientWidth, container.clientHeight);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1;
    container.appendChild(this.renderer.domElement);
  }

  private setupScene(): void {
    this.scene.background = new THREE.Color(0xbfe3dd);
    
    // Add ambient light
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    this.scene.add(ambientLight);

    // Add directional light
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(10, 10, 5);
    directionalLight.castShadow = true;
    directionalLight.shadow.mapSize.width = 2048;
    directionalLight.shadow.mapSize.height = 2048;
    this.scene.add(directionalLight);
  }

  private setupCamera(): void {
    this.camera.position.set(5, 2, 8);
  }

  addObject(object: THREE.Object3D): void {
    this.scene.add(object);
  }

  setAnimationManager(manager: AnimationManager): void {
    this.animationManager = manager;
  }

  render(): void {
    this.renderer.render(this.scene, this.camera);
  }

  updateAnimation(deltaTime: number): void {
    if (this.animationManager) {
      this.animationManager.update(deltaTime);
    }
  }

  resize(width: number, height: number): void {
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
  }

  dispose(): void {
    this.animationManager?.dispose();
    this.renderer.dispose();
  }

  get sceneObject(): THREE.Scene {
    return this.scene;
  }

  get cameraObject(): THREE.PerspectiveCamera {
    return this.camera;
  }

  get rendererObject(): THREE.WebGLRenderer {
    return this.renderer;
  }
}
