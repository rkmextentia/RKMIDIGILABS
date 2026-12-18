import * as THREE from 'three';

export type RajeshState =
  | 'idle'
  | 'walk'
  | 'sit'
  | 'stand'
  | 'wave'
  | 'nod'
  | 'smile'
  | 'listening'
  | 'thinking'
  | 'speaking'
  | 'glasses'
  | 'walk_off'
  | 'walk_in';

function createSkinTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(128, 128, 24, 128, 128, 140);
    grad.addColorStop(0, '#e3a682');
    grad.addColorStop(0.65, '#d69772');
    grad.addColorStop(1, '#c3825e');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);

    // Subtle warm cheek flush for realistic friendly warmth
    const cheek = ctx.createRadialGradient(90, 148, 4, 90, 148, 42);
    cheek.addColorStop(0, 'rgba(225, 118, 98, 0.22)');
    cheek.addColorStop(1, 'rgba(225, 118, 98, 0)');
    ctx.fillStyle = cheek;
    ctx.fillRect(0, 0, 256, 256);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createSuitFabricTexture(baseHex: string, weaveHex: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, 128, 128);
    ctx.fillStyle = weaveHex;
    for (let y = 0; y < 128; y += 4) {
      for (let x = (y % 8 === 0 ? 0 : 2); x < 128; x += 4) {
        ctx.fillRect(x, y, 1.5, 1.5);
      }
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(6, 6);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createHairTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#bfc6d1';
    ctx.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 240; i++) {
      ctx.strokeStyle = i % 3 === 0 ? '#ebeff5' : i % 3 === 1 ? '#8c94a3' : '#d5dce6';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      const x = (i * 17) % 128;
      const y = (i * 29) % 128;
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + 8, y + 6, x + 14, y - 4);
      ctx.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export class Rajesh3DCharacter {
  private container: HTMLElement;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private renderer: THREE.WebGLRenderer;
  private clock = new THREE.Clock();
  private rafId: number | null = null;
  private disposed = false;

  // Full-body articulated humanoid rig
  private rootGroup = new THREE.Group();
  private pelvisGroup = new THREE.Group();
  private torsoGroup = new THREE.Group();
  private headGroup = new THREE.Group();

  private rightArmGroup = new THREE.Group();
  private rightForearmGroup = new THREE.Group();
  private leftArmGroup = new THREE.Group();
  private leftForearmGroup = new THREE.Group();

  private rightLegGroup = new THREE.Group();
  private rightKneeGroup = new THREE.Group();
  private rightFootGroup = new THREE.Group();
  private leftLegGroup = new THREE.Group();
  private leftKneeGroup = new THREE.Group();
  private leftFootGroup = new THREE.Group();

  private shadowDisc!: THREE.Mesh;

  // Expressive facial rig
  private leftEyelid!: THREE.Mesh;
  private rightEyelid!: THREE.Mesh;
  private leftPupil!: THREE.Mesh;
  private rightPupil!: THREE.Mesh;
  private leftBrow!: THREE.Mesh;
  private rightBrow!: THREE.Mesh;
  private upperLip!: THREE.Mesh;
  private lowerLip!: THREE.Mesh;
  private mouthOpening!: THREE.Mesh;

  // Behavioral state (Windows XP Rover style)
  private state: RajeshState = 'stand';
  private stateTimer = 0;
  private idleCooldown = 5.5;
  private isSpeaking = false;
  private isSitting = false;
  private patrolPhase = 0;
  private walkDirection = 1;
  private currentX = 0;
  private currentRootYawY = 0;
  private stageOpacity = 1;

  // Cursor gaze & blinking
  private pointerX = 0;
  private pointerY = 0;
  private blinkTimer = 2.4;
  private blinkProgress = 0;
  private isBlinking = false;
  private speakIntensity = 0;
  private smileAmount = 0.25;
  private walkInPhase = 0;
  private walkOffPhase = 0;
  private walkOffDoneCallback: (() => void) | null = null;

  private boundPointerMove: (e: PointerEvent) => void;
  private boundResize: () => void;

  constructor(container: HTMLElement) {
    this.container = container;
    const width = Math.max(container.clientWidth || 220, 140);
    const height = Math.max(container.clientHeight || 260, 160);

    this.scene = new THREE.Scene();

    // Frame full miniature character neatly from head to shoes with generous catwalk headroom
    this.camera = new THREE.PerspectiveCamera(32, width / height, 0.1, 100);
    this.camera.position.set(0, 1.05, 4.95);
    this.camera.lookAt(0, 0.96, 0);

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true, // Strictly transparent background
      powerPreference: 'high-performance',
    });
    this.renderer.setClearColor(0x000000, 0);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(width, height);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.05;

    container.innerHTML = '';
    container.appendChild(this.renderer.domElement);

    this.setupLighting();
    this.buildCharacter();
    this.scene.add(this.rootGroup);

    this.boundPointerMove = (e: PointerEvent) => {
      const rect = this.container.getBoundingClientRect();
      const cx = rect.left + rect.width * 0.5;
      const cy = rect.top + rect.height * 0.35;
      this.pointerX = THREE.MathUtils.clamp((e.clientX - cx) / 480, -1, 1);
      this.pointerY = THREE.MathUtils.clamp((e.clientY - cy) / 380, -1, 1);
    };

    this.boundResize = () => this.resize();
    window.addEventListener('pointermove', this.boundPointerMove, { passive: true });
    window.addEventListener('resize', this.boundResize);

    // Friendly Rover entrance: quick patrol walk in & cheerful wave
    this.setState('wave', 2.6);
    this.animate();
  }

  private setupLighting() {
    const hemi = new THREE.HemisphereLight(0xf8fafc, 0x334155, 1.15);
    this.scene.add(hemi);

    const key = new THREE.DirectionalLight(0xfff5ec, 1.75);
    key.position.set(2.4, 4.2, 4.0);
    this.scene.add(key);

    const fill = new THREE.DirectionalLight(0xbfdbfe, 0.78);
    fill.position.set(-2.5, 2.0, 2.5);
    this.scene.add(fill);

    const rim = new THREE.DirectionalLight(0xffffff, 0.65);
    rim.position.set(-1.0, 3.2, -2.8);
    this.scene.add(rim);
  }

  private buildCharacter() {
    const skinTex = createSkinTexture();
    const blazerTex = createSuitFabricTexture('#142c61', '#1b3978');
    const trouserTex = createSuitFabricTexture('#10234d', '#162f66');
    const shirtTex = createSuitFabricTexture('#9bc8fa', '#89b9f0');
    const hairTex = createHairTexture();

    const skinMat = new THREE.MeshStandardMaterial({
      map: skinTex,
      roughness: 0.56,
      metalness: 0.02,
    });
    const suitMat = new THREE.MeshStandardMaterial({
      map: blazerTex,
      roughness: 0.62,
      metalness: 0.06,
    });
    const lapelMat = new THREE.MeshStandardMaterial({
      color: 0x0d1f47,
      roughness: 0.55,
      metalness: 0.08,
    });
    const trouserMat = new THREE.MeshStandardMaterial({
      map: trouserTex,
      roughness: 0.64,
      metalness: 0.05,
    });
    const shoeMat = new THREE.MeshStandardMaterial({
      color: 0x171920,
      roughness: 0.25,
      metalness: 0.22,
    });
    const shirtMat = new THREE.MeshStandardMaterial({
      map: shirtTex,
      roughness: 0.55,
      metalness: 0.02,
    });
    const pocketSquareMat = new THREE.MeshStandardMaterial({
      color: 0x60a5fa,
      roughness: 0.45,
    });
    const hairSilverMat = new THREE.MeshStandardMaterial({
      map: hairTex,
      color: 0xd9dfe8,
      roughness: 0.72,
      metalness: 0.04,
    });
    const hairUnderMat = new THREE.MeshStandardMaterial({
      map: hairTex,
      color: 0x858e9e,
      roughness: 0.78,
    });
    const frameMat = new THREE.MeshStandardMaterial({
      color: 0x111318, // Black rectangular frames matching Rajesh's glasses
      roughness: 0.24,
      metalness: 0.35,
    });
    const lensMat = new THREE.MeshPhysicalMaterial({
      color: 0xf0f9ff,
      transparent: true,
      opacity: 0.16,
      roughness: 0.05,
      metalness: 0.05,
      reflectivity: 0.85,
    });

    // Subtle soft alpha ground contact shadow (no UI shape/ring, pure depth cue)
    const shadowCanvas = document.createElement('canvas');
    shadowCanvas.width = 128;
    shadowCanvas.height = 128;
    const sctx = shadowCanvas.getContext('2d');
    if (sctx) {
      const g = sctx.createRadialGradient(64, 64, 6, 64, 64, 60);
      g.addColorStop(0, 'rgba(2, 6, 23, 0.36)');
      g.addColorStop(1, 'rgba(2, 6, 23, 0)');
      sctx.fillStyle = g;
      sctx.fillRect(0, 0, 128, 128);
    }
    const shadowTex = new THREE.CanvasTexture(shadowCanvas);
    this.shadowDisc = new THREE.Mesh(
      new THREE.PlaneGeometry(0.95, 0.95),
      new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false })
    );
    this.shadowDisc.rotation.x = -Math.PI / 2;
    this.shadowDisc.position.set(0, 0.01, 0);
    this.rootGroup.add(this.shadowDisc);

    // 1. Pelvis Group (height 0.76 standing, drops smoothly to ~0.46 sitting)
    this.pelvisGroup.position.set(0, 0.78, 0);
    this.rootGroup.add(this.pelvisGroup);

    const pelvisMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.23, 0.16, 20), trouserMat);
    pelvisMesh.scale.set(1.12, 1, 0.76);
    this.pelvisGroup.add(pelvisMesh);

    // 2. Articulated Legs, Knees & Ankle/Dress Shoes (Right & Left)
    const buildLeg = (hipX: number, legGroup: THREE.Group, kneeGroup: THREE.Group, shoeGroup: THREE.Group) => {
      legGroup.position.set(hipX, -0.04, 0);

      // Hip joint + Thigh
      const thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.088, 0.36, 16), trouserMat);
      thigh.position.set(0, -0.18, 0);
      legGroup.add(thigh);

      // Knee joint + Shin + Articulated Shoe
      kneeGroup.position.set(0, -0.36, 0);
      const kneeCap = new THREE.Mesh(new THREE.SphereGeometry(0.086, 14, 14), trouserMat);
      kneeGroup.add(kneeCap);

      const shin = new THREE.Mesh(new THREE.CylinderGeometry(0.086, 0.072, 0.34, 16), trouserMat);
      shin.position.set(0, -0.17, 0);
      kneeGroup.add(shin);

      // Polished Dress Shoe (ankle pivot for heel-strike & toe-off roll)
      shoeGroup.position.set(0, -0.36, 0.04);
      const heel = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.065, 0.12), shoeMat);
      heel.position.set(0, 0, -0.03);
      const toe = new THREE.Mesh(new THREE.SphereGeometry(0.064, 14, 14), shoeMat);
      toe.position.set(0, -0.005, 0.055);
      toe.scale.set(0.9, 0.58, 1.35);
      shoeGroup.add(heel, toe);
      kneeGroup.add(shoeGroup);

      legGroup.add(kneeGroup);
      this.pelvisGroup.add(legGroup);
    };

    buildLeg(-0.125, this.rightLegGroup, this.rightKneeGroup, this.rightFootGroup);
    buildLeg(0.125, this.leftLegGroup, this.leftKneeGroup, this.leftFootGroup);

    // 3. Upper Torso & Tailored Navy Suit Blazer
    this.torsoGroup.position.set(0, 0.08, 0);
    this.pelvisGroup.add(this.torsoGroup);

    const jacket = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.25, 0.62, 24), suitMat);
    jacket.position.set(0, 0.32, 0);
    jacket.scale.set(1.16, 1, 0.74);
    this.torsoGroup.add(jacket);

    // Blazer bottom skirt over hips
    const jacketSkirt = new THREE.Mesh(new THREE.CylinderGeometry(0.255, 0.29, 0.18, 22), suitMat);
    jacketSkirt.position.set(0, -0.02, 0);
    jacketSkirt.scale.set(1.16, 1, 0.75);
    this.torsoGroup.add(jacketSkirt);

    // Blazer button
    const jBtn = new THREE.Mesh(
      new THREE.SphereGeometry(0.017, 10, 10),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.35 })
    );
    jBtn.position.set(0, 0.12, 0.195);
    this.torsoGroup.add(jBtn);

    // Light blue dress shirt V-front & collar
    const shirtFront = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.09, 0.42, 16), shirtMat);
    shirtFront.position.set(0, 0.39, 0.12);
    shirtFront.scale.set(1.08, 1, 0.56);
    this.torsoGroup.add(shirtFront);

    const collarGeo = new THREE.BoxGeometry(0.09, 0.075, 0.032);
    const lCollar = new THREE.Mesh(collarGeo, shirtMat);
    lCollar.position.set(-0.065, 0.61, 0.105);
    lCollar.rotation.set(0.32, 0.35, -0.35);
    const rCollar = new THREE.Mesh(collarGeo, shirtMat);
    rCollar.position.set(0.065, 0.61, 0.105);
    rCollar.rotation.set(0.32, -0.35, 0.35);
    this.torsoGroup.add(lCollar, rCollar);

    // Jacket Lapels
    const lapelGeo = new THREE.BoxGeometry(0.09, 0.38, 0.038);
    const lLapel = new THREE.Mesh(lapelGeo, lapelMat);
    lLapel.position.set(-0.11, 0.41, 0.175);
    lLapel.rotation.set(-0.08, 0.24, -0.24);
    const rLapel = new THREE.Mesh(lapelGeo, lapelMat);
    rLapel.position.set(0.11, 0.41, 0.175);
    rLapel.rotation.set(-0.08, -0.24, 0.24);
    this.torsoGroup.add(lLapel, rLapel);

    // Light blue pocket square (viewer's right chest)
    const pocketSq = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.032, 0.016), pocketSquareMat);
    pocketSq.position.set(0.18, 0.42, 0.19);
    pocketSq.rotation.z = 0.18;
    this.torsoGroup.add(pocketSq);

    // Rounded Suit Shoulders & Neck
    const shoulderGeo = new THREE.SphereGeometry(0.115, 16, 16);
    const lShoulder = new THREE.Mesh(shoulderGeo, suitMat);
    lShoulder.position.set(-0.32, 0.56, 0);
    const rShoulder = new THREE.Mesh(shoulderGeo, suitMat);
    rShoulder.position.set(0.32, 0.56, 0);
    this.torsoGroup.add(lShoulder, rShoulder);

    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.108, 0.15, 16), skinMat);
    neck.position.set(0, 0.68, 0.01);
    this.torsoGroup.add(neck);

    // 4. Expressive Head Group (Miniature Friendly Proportions matching Rajesh's Face, Silver Hair & Black Glasses)
    this.headGroup.position.set(0, 0.96, 0.02);
    this.torsoGroup.add(this.headGroup);

    const cranium = new THREE.Mesh(new THREE.SphereGeometry(0.285, 32, 32), skinMat);
    cranium.scale.set(0.95, 1.08, 0.96);
    this.headGroup.add(cranium);

    const jaw = new THREE.Mesh(new THREE.SphereGeometry(0.17, 20, 20), skinMat);
    jaw.position.set(0, -0.14, 0.085);
    jaw.scale.set(1.04, 0.86, 0.92);
    this.headGroup.add(jaw);

    // Ears
    const earGeo = new THREE.SphereGeometry(0.064, 14, 14);
    const lEar = new THREE.Mesh(earGeo, skinMat);
    lEar.position.set(-0.27, -0.015, -0.01);
    lEar.scale.set(0.42, 0.88, 0.62);
    const rEar = new THREE.Mesh(earGeo, skinMat);
    rEar.position.set(0.27, -0.015, -0.01);
    rEar.scale.set(0.42, 0.88, 0.62);
    this.headGroup.add(lEar, rEar);

    // Nose
    const noseBridge = new THREE.Mesh(new THREE.ConeGeometry(0.038, 0.1, 14), skinMat);
    noseBridge.position.set(0, -0.02, 0.272);
    noseBridge.rotation.x = Math.PI * 0.42;
    const noseTip = new THREE.Mesh(new THREE.SphereGeometry(0.032, 12, 12), skinMat);
    noseTip.position.set(0, -0.045, 0.305);
    this.headGroup.add(noseBridge, noseTip);

    // Voluminous Wavy Silver-Grey Curly Hair matching uploaded reference portrait
    const hairGroup = new THREE.Group();
    const curls: Array<[number, number, number, number, boolean?]> = [
      [0, 0.275, 0.03, 0.15, false],
      [-0.115, 0.255, 0.09, 0.118, false],
      [0.115, 0.255, 0.09, 0.118, false],
      [-0.2, 0.195, 0.03, 0.105, true],
      [0.2, 0.195, 0.03, 0.105, true],
      [0.02, 0.305, -0.045, 0.138, false],
      [-0.13, 0.235, -0.095, 0.115, true],
      [0.13, 0.235, -0.095, 0.115, true],
      [-0.235, 0.115, -0.03, 0.088, true],
      [0.235, 0.115, -0.03, 0.088, true],
      [-0.06, 0.265, 0.16, 0.092, false],
      [0.065, 0.275, 0.155, 0.092, false],
      [0, 0.175, -0.205, 0.15, true],
      [-0.15, 0.105, -0.17, 0.11, true],
      [0.15, 0.105, -0.17, 0.11, true],
      [-0.245, 0.02, -0.075, 0.07, true],
      [0.245, 0.02, -0.075, 0.07, true],
    ];
    curls.forEach(([x, y, z, r, dark]) => {
      const curl = new THREE.Mesh(
        new THREE.SphereGeometry(r, 14, 14),
        dark ? hairUnderMat : hairSilverMat
      );
      curl.position.set(x, y, z);
      curl.scale.set(1.06, 0.9, 1.04);
      hairGroup.add(curl);
    });
    this.headGroup.add(hairGroup);

    // Eyes & Eyelids for realistic blinking & gaze tracking
    const eyeWhiteGeo = new THREE.SphereGeometry(0.042, 16, 16);
    const eyeWhiteMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.2 });
    const pupilGeo = new THREE.SphereGeometry(0.023, 14, 14);
    const pupilMat = new THREE.MeshStandardMaterial({ color: 0x22150f, roughness: 0.15 });
    const eyelidGeo = new THREE.SphereGeometry(0.045, 16, 16, 0, Math.PI * 2, 0, Math.PI * 0.56);

    const buildEye = (x: number, isLeft: boolean) => {
      const socket = new THREE.Group();
      socket.position.set(x, 0.042, 0.242);
      const white = new THREE.Mesh(eyeWhiteGeo, eyeWhiteMat);
      white.scale.set(1, 0.85, 0.72);
      const pupil = new THREE.Mesh(pupilGeo, pupilMat);
      pupil.position.set(0, 0, 0.022);
      const lid = new THREE.Mesh(eyelidGeo, skinMat);
      lid.rotation.x = -Math.PI * 0.48;
      socket.add(white, pupil, lid);
      this.headGroup.add(socket);

      if (isLeft) {
        this.leftPupil = pupil;
        this.leftEyelid = lid;
      } else {
        this.rightPupil = pupil;
        this.rightEyelid = lid;
      }
    };

    buildEye(-0.098, false);
    buildEye(0.098, true);

    // Dark Expressive Eyebrows
    const browGeo = new THREE.BoxGeometry(0.09, 0.021, 0.024);
    const browMat = new THREE.MeshStandardMaterial({ color: 0x1b1e27, roughness: 0.65 });
    this.rightBrow = new THREE.Mesh(browGeo, browMat);
    this.rightBrow.position.set(-0.098, 0.112, 0.255);
    this.rightBrow.rotation.z = 0.05;
    this.leftBrow = new THREE.Mesh(browGeo, browMat);
    this.leftBrow.position.set(0.098, 0.112, 0.255);
    this.leftBrow.rotation.z = -0.05;
    this.headGroup.add(this.rightBrow, this.leftBrow);

    // Black Rectangular Eyeglasses
    const glasses = new THREE.Group();
    glasses.position.set(0, 0.04, 0.294);
    const buildRim = (cx: number) => {
      const g = new THREE.Group();
      g.position.set(cx, 0, 0);
      const topBar = new THREE.Mesh(new THREE.BoxGeometry(0.138, 0.015, 0.015), frameMat);
      topBar.position.set(0, 0.044, 0);
      const botBar = new THREE.Mesh(new THREE.BoxGeometry(0.138, 0.01, 0.013), frameMat);
      botBar.position.set(0, -0.044, 0);
      const lBar = new THREE.Mesh(new THREE.BoxGeometry(0.011, 0.09, 0.013), frameMat);
      lBar.position.set(-0.068, 0, 0);
      const rBar = new THREE.Mesh(new THREE.BoxGeometry(0.011, 0.09, 0.013), frameMat);
      rBar.position.set(0.068, 0, 0);
      const lens = new THREE.Mesh(new THREE.PlaneGeometry(0.128, 0.078), lensMat);
      g.add(topBar, botBar, lBar, rBar, lens);
      return g;
    };
    glasses.add(buildRim(-0.099), buildRim(0.099));
    const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.062, 0.012, 0.013), frameMat);
    bridge.position.set(0, 0.024, 0);
    glasses.add(bridge);

    const templeGeo = new THREE.BoxGeometry(0.01, 0.013, 0.26);
    const rTemple = new THREE.Mesh(templeGeo, frameMat);
    rTemple.position.set(-0.178, 0.024, -0.13);
    rTemple.rotation.y = -0.18;
    const lTemple = new THREE.Mesh(templeGeo, frameMat);
    lTemple.position.set(0.178, 0.024, -0.13);
    lTemple.rotation.y = 0.18;
    glasses.add(rTemple, lTemple);
    this.headGroup.add(glasses);

    // Expressive Smiling Mouth & Lip-Sync Jaw
    const mouthGroup = new THREE.Group();
    mouthGroup.position.set(0, -0.14, 0.254);

    this.upperLip = new THREE.Mesh(
      new THREE.TorusGeometry(0.052, 0.009, 8, 20, Math.PI),
      new THREE.MeshStandardMaterial({ color: 0xa66250, roughness: 0.48 })
    );
    this.upperLip.rotation.z = Math.PI;
    this.upperLip.position.set(0, 0.015, 0);
    mouthGroup.add(this.upperLip);

    this.lowerLip = new THREE.Mesh(
      new THREE.TorusGeometry(0.048, 0.01, 8, 20, Math.PI),
      new THREE.MeshStandardMaterial({ color: 0xb8705c, roughness: 0.42 })
    );
    this.lowerLip.rotation.z = Math.PI;
    this.lowerLip.position.set(0, 0.008, 0);
    mouthGroup.add(this.lowerLip);

    this.mouthOpening = new THREE.Mesh(
      new THREE.SphereGeometry(0.032, 14, 12),
      new THREE.MeshBasicMaterial({ color: 0x381616 })
    );
    this.mouthOpening.scale.set(1.25, 0.06, 0.32);
    this.mouthOpening.position.set(0, -0.008, -0.002);
    mouthGroup.add(this.mouthOpening);
    this.headGroup.add(mouthGroup);

    // 5. Articulated Humanoid Arms & Sculpted Hands
    const buildArm = (shoulderX: number, armGroup: THREE.Group, forearmGroup: THREE.Group) => {
      armGroup.position.set(shoulderX, 0.52, 0.01);
      const upperArm = new THREE.Mesh(new THREE.CylinderGeometry(0.078, 0.068, 0.31, 14), suitMat);
      upperArm.position.set(0, -0.15, 0);
      armGroup.add(upperArm);

      forearmGroup.position.set(0, -0.3, 0);
      const elbow = new THREE.Mesh(new THREE.SphereGeometry(0.066, 12, 12), suitMat);
      forearmGroup.add(elbow);

      const forearm = new THREE.Mesh(new THREE.CylinderGeometry(0.066, 0.056, 0.28, 14), suitMat);
      forearm.position.set(0, -0.14, 0);
      forearmGroup.add(forearm);

      const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.058, 0.035, 14), shirtMat);
      cuff.position.set(0, -0.285, 0);
      forearmGroup.add(cuff);

      const hand = new THREE.Mesh(new THREE.SphereGeometry(0.058, 14, 14), skinMat);
      hand.position.set(0, -0.345, 0.012);
      hand.scale.set(0.9, 1.18, 0.56);
      forearmGroup.add(hand);

      const thumb = new THREE.Mesh(new THREE.CapsuleGeometry(0.016, 0.035, 6, 8), skinMat);
      thumb.position.set(shoulderX < 0 ? 0.042 : -0.042, -0.325, 0.028);
      thumb.rotation.z = shoulderX < 0 ? -0.55 : 0.55;
      forearmGroup.add(thumb);

      armGroup.add(forearmGroup);
      this.torsoGroup.add(armGroup);
    };

    buildArm(-0.35, this.rightArmGroup, this.rightForearmGroup);
    buildArm(0.35, this.leftArmGroup, this.leftForearmGroup);
  }

  public setState(newState: RajeshState, durationSec = 0) {
    this.state = newState;
    this.stateTimer = durationSec;
    if (newState === 'sit') this.isSitting = true;
    else if (newState === 'stand' || newState === 'walk' || newState === 'wave') this.isSitting = false;
  }

  public setSpeaking(active: boolean) {
    this.isSpeaking = active;
    if (active) {
      if (this.isSitting) this.isSitting = false;
      this.state = 'speaking';
      this.stateTimer = 0;
    } else if (this.state === 'speaking') {
      this.state = 'smile';
      this.stateTimer = 1.6;
    }
  }

  public playReaction(action: RajeshState) {
    const duration = action === 'sit' || action === 'stand' ? 4.5 : 2.6;
    this.setState(action, duration);
  }

  public walkOff(onDone?: () => void) {
    this.isSpeaking = false;
    this.isSitting = false;
    this.walkOffPhase = 0;
    this.patrolPhase = 0;
    this.walkOffDoneCallback = onDone || null;
    this.state = 'walk_off';
    this.stateTimer = 0;
  }

  public walkIn() {
    this.isSpeaking = false;
    this.isSitting = false;
    this.walkOffDoneCallback = null;
    this.walkInPhase = 0;
    this.patrolPhase = 0;
    this.currentX = 1.48;
    this.currentRootYawY = -Math.PI * 0.44;
    this.rootGroup.position.x = 1.48;
    this.rootGroup.rotation.y = this.currentRootYawY;
    this.stageOpacity = 0;
    this.renderer.domElement.style.opacity = '0';
    this.state = 'walk_in';
    this.stateTimer = 0;
  }

  /**
   * Computes coordinated human gait angles (hips, knees, ankle roll, spine counter-twist & arm swing).
   */
  private computeHumanGait(phase: number, legAmp: number, armAmp: number) {
    const s = Math.sin(phase);
    const c = Math.cos(phase);
    return {
      pelvisY: 0.78 + Math.abs(Math.cos(phase)) * 0.036,
      pelvisYawY: s * 0.065,
      pelvisRollZ: c * 0.028,
      torsoYawY: -s * 0.1,
      torsoTiltX: 0.05 + Math.abs(c) * 0.015,
      rLegX: -s * legAmp,
      lLegX: s * legAmp,
      rKneeX: 0.08 + Math.max(0, c) * 0.62,
      lKneeX: 0.08 + Math.max(0, -c) * 0.62,
      rFootX: c < 0 ? -0.18 * Math.abs(s) : 0.16 * s,
      lFootX: c > 0 ? -0.18 * Math.abs(s) : -0.16 * s,
      rArmX: s * armAmp,
      lArmX: -s * armAmp,
      rForeX: -0.34 - Math.max(0, s) * 0.18,
      lForeX: -0.34 - Math.max(0, -s) * 0.18,
    };
  }

  public resize() {
    if (this.disposed) return;
    const width = Math.max(this.container.clientWidth || 220, 140);
    const height = Math.max(this.container.clientHeight || 260, 160);
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
  }

  private runRoverIdleBehavior(dt: number) {
    if (
      this.isSpeaking ||
      this.state === 'listening' ||
      this.state === 'thinking' ||
      this.state === 'walk_off' ||
      this.state === 'walk_in'
    ) {
      return;
    }

    if (this.stateTimer > 0) {
      this.stateTimer -= dt;
      if (this.stateTimer <= 0) {
        this.state = this.isSitting ? 'sit' : 'idle';
      }
      return;
    }

    this.idleCooldown -= dt;
    if (this.idleCooldown <= 0) {
      this.idleCooldown = 5.5 + Math.random() * 4.5;
      const choices: RajeshState[] = this.isSitting
        ? ['nod', 'smile', 'stand', 'wave']
        : ['walk', 'glasses', 'nod', 'sit', 'wave', 'smile'];
      const pick = choices[Math.floor(Math.random() * choices.length)];
      if (pick === 'sit') {
        this.setState('sit', 6.5);
      } else if (pick === 'walk') {
        this.walkDirection = this.currentX > 0.15 ? -1 : this.currentX < -0.15 ? 1 : Math.random() > 0.5 ? 1 : -1;
        this.setState('walk', 2.4);
      } else if (pick === 'stand') {
        this.isSitting = false;
        this.setState('stand', 2.2);
      } else {
        this.setState(pick, 2.4);
      }
    }
  }

  private animate = () => {
    if (this.disposed) return;
    this.rafId = requestAnimationFrame(this.animate);

    const dt = Math.min(this.clock.getDelta(), 0.05);
    const t = this.clock.getElapsedTime();

    this.runRoverIdleBehavior(dt);

    // 1. Natural Randomized Eyelid Blinking
    this.blinkTimer -= dt;
    if (this.blinkTimer <= 0 && !this.isBlinking) {
      this.isBlinking = true;
      this.blinkProgress = 0;
    }
    let blinkAmount = 0;
    if (this.isBlinking) {
      this.blinkProgress += dt * 7.8;
      blinkAmount = Math.sin(Math.min(this.blinkProgress, Math.PI));
      if (this.blinkProgress >= Math.PI) {
        this.isBlinking = false;
        this.blinkTimer = 2.2 + Math.random() * 3.2;
      }
    }
    const lidPitch = THREE.MathUtils.lerp(-Math.PI * 0.48, 0.15, blinkAmount);
    this.leftEyelid.rotation.x = lidPitch;
    this.rightEyelid.rotation.x = lidPitch;

    // Default target pose (friendly standing executive posture)
    let rootYawY = 0;
    let pelvisY = 0.78 + Math.sin(t * 2.0) * 0.01;
    let pelvisYawY = 0;
    let pelvisRollZ = 0;
    let torsoTiltX = 0.02;
    let torsoYawY = 0;
    let headY = this.pointerX * 0.28;
    let headX = this.pointerY * 0.14;
    let headZ = 0;
    let browLift = 0;
    let browTilt = 0.05;
    let targetSmile = 0.28;

    let rLegX = 0;
    let rKneeX = 0;
    let rFootX = 0;
    let lLegX = 0;
    let lKneeX = 0;
    let lFootX = 0;

    let rArmX = -0.14;
    let rArmZ = -0.08;
    let rForeX = -0.22;
    let rForeZ = 0;
    let lArmX = -0.14;
    let lArmZ = 0.08;
    let lForeX = -0.22;
    let lForeZ = 0;
    let targetOpacity = 1;

    // 2. Pose & Gesture State Machine (Man-versed WalkIn / WalkOff / Walk / Sit / Stand / Wave / Nod / Listen / Think / Speak / Glasses)
    if (this.state === 'walk_off') {
      this.walkOffPhase += dt;
      if (this.walkOffPhase < 1.05) {
        // Phase 1: Gentlemanly farewell bow/nod + warm wave before turning
        const p = this.walkOffPhase / 1.05;
        const bowEase = Math.sin(p * Math.PI);
        rootYawY = 0;
        torsoTiltX = 0.14 * bowEase;
        headX = 0.15 * bowEase;
        headY = 0.08;
        rArmX = -1.88;
        rArmZ = -0.52 + Math.sin(t * 9.2) * 0.24;
        rForeX = -0.45;
        lArmX = -0.34;
        lForeX = -0.92; // Left hand politely near waistcoat/jacket front
        lArmZ = -0.08;
        browLift = 0.014;
        targetSmile = 0.82;
      } else if (this.walkOffPhase < 1.48) {
        // Phase 2: Smoothly pivot full body toward stage-right exit while glancing warmly back
        const turnT = (this.walkOffPhase - 1.05) / 0.43;
        const smoothTurn = turnT * turnT * (3 - 2 * turnT);
        rootYawY = THREE.MathUtils.lerp(0, Math.PI * 0.46, smoothTurn);
        headY = THREE.MathUtils.lerp(0.08, -0.42, smoothTurn);
        torsoTiltX = 0.04;
        rArmX = -0.18;
        lArmX = -0.18;
        rForeX = -0.3;
        lForeX = -0.3;
        rLegX = -0.12 * smoothTurn;
        rKneeX = 0.14 * smoothTurn;
        targetSmile = 0.62;
      } else {
        // Phase 3: Unhurried, balanced executive stride off stage
        this.patrolPhase += dt * 6.8;
        const speed = 0.96;
        this.currentX += dt * speed;
        const gait = this.computeHumanGait(this.patrolPhase, 0.56, 0.44);
        rootYawY = Math.PI * 0.46;
        pelvisY = gait.pelvisY;
        pelvisYawY = gait.pelvisYawY;
        pelvisRollZ = gait.pelvisRollZ;
        torsoYawY = gait.torsoYawY;
        torsoTiltX = gait.torsoTiltX;
        rLegX = gait.rLegX;
        lLegX = gait.lLegX;
        rKneeX = gait.rKneeX;
        lKneeX = gait.lKneeX;
        rFootX = gait.rFootX;
        lFootX = gait.lFootX;
        rArmX = gait.rArmX;
        lArmX = gait.lArmX;
        rForeX = gait.rForeX;
        lForeX = gait.lForeX;
        headY = -0.18 * Math.max(0, 1 - (this.walkOffPhase - 1.45));
        targetSmile = 0.45;
        targetOpacity = this.currentX > 1.18 ? Math.max(0, 1 - (this.currentX - 1.18) / 0.38) : 1;

        if (this.currentX >= 1.56) {
          const cb = this.walkOffDoneCallback;
          this.walkOffDoneCallback = null;
          this.state = 'idle';
          this.renderer.domElement.style.opacity = '0';
          if (cb) cb();
        }
      }
    } else if (this.state === 'walk_in') {
      this.walkInPhase += dt;
      if (this.currentX > 0.04) {
        // Phase 1: Confident gentleman stride in from stage-right with warm gaze toward user
        this.patrolPhase += dt * 6.6;
        const distFactor = THREE.MathUtils.clamp(this.currentX / 0.38, 0.28, 1);
        this.currentX = Math.max(0, this.currentX - dt * 0.96 * distFactor);
        const gait = this.computeHumanGait(this.patrolPhase, 0.56 * distFactor, 0.42 * distFactor);
        const settleTurn = 1 - THREE.MathUtils.clamp(this.currentX / 0.36, 0, 1);
        rootYawY = THREE.MathUtils.lerp(-Math.PI * 0.44, 0, settleTurn * settleTurn * (3 - 2 * settleTurn));
        pelvisY = gait.pelvisY;
        pelvisYawY = gait.pelvisYawY * distFactor;
        pelvisRollZ = gait.pelvisRollZ * distFactor;
        torsoYawY = gait.torsoYawY * distFactor;
        torsoTiltX = gait.torsoTiltX;
        rLegX = gait.rLegX;
        lLegX = gait.lLegX;
        rKneeX = gait.rKneeX;
        lKneeX = gait.lKneeX;
        rFootX = gait.rFootX;
        lFootX = gait.lFootX;
        rArmX = gait.rArmX;
        lArmX = gait.lArmX;
        rForeX = gait.rForeX;
        lForeX = gait.lForeX;
        headY = THREE.MathUtils.lerp(0.38, this.pointerX * 0.25, settleTurn);
        browLift = 0.01;
        targetSmile = 0.65;
        targetOpacity = THREE.MathUtils.clamp((1.48 - this.currentX) / 0.28, 0.08, 1);
      } else {
        // Phase 2: Poised gentleman stop, slight respectful nod & lapel ease -> welcome wave
        const settleElapsed = this.walkInPhase - 1.5;
        this.currentX = 0;
        rootYawY = 0;
        const p = THREE.MathUtils.clamp(settleElapsed / 0.55, 0, 1);
        const nodArc = Math.sin(p * Math.PI);
        torsoTiltX = 0.02 + 0.08 * nodArc;
        headX = 0.12 * nodArc;
        lArmX = -0.32 * nodArc - 0.14 * (1 - nodArc);
        lForeX = -0.82 * nodArc - 0.22 * (1 - nodArc);
        rArmX = THREE.MathUtils.lerp(-0.2, -1.35, p);
        rArmZ = THREE.MathUtils.lerp(-0.08, -0.45, p);
        rForeX = THREE.MathUtils.lerp(-0.25, -0.45, p);
        browLift = 0.014;
        targetSmile = 0.8;
        if (p >= 1) {
          this.setState('wave', 2.2);
        }
      }
    } else if (this.state === 'walk') {
      this.patrolPhase += dt * 6.2;
      this.currentX = THREE.MathUtils.clamp(this.currentX + this.walkDirection * dt * 0.28, -0.42, 0.42);
      const gait = this.computeHumanGait(this.patrolPhase, 0.52, 0.4);
      rootYawY = this.walkDirection * 0.52;
      pelvisY = gait.pelvisY;
      pelvisYawY = gait.pelvisYawY;
      pelvisRollZ = gait.pelvisRollZ;
      torsoYawY = gait.torsoYawY;
      torsoTiltX = gait.torsoTiltX;
      rLegX = gait.rLegX;
      lLegX = gait.lLegX;
      rKneeX = gait.rKneeX;
      lKneeX = gait.lKneeX;
      rFootX = gait.rFootX;
      lFootX = gait.lFootX;
      rArmX = gait.rArmX;
      lArmX = gait.lArmX;
      rForeX = gait.rForeX;
      lForeX = gait.lForeX;
      headY = -this.walkDirection * 0.18 + this.pointerX * 0.18;
      targetSmile = 0.48;
    } else if (this.state === 'sit' || this.isSitting) {
      pelvisY = 0.46 + Math.sin(t * 1.6) * 0.006;
      torsoTiltX = 0.06;
      rLegX = -1.42;
      lLegX = -1.42;
      rKneeX = 1.44;
      lKneeX = 1.44;
      rArmX = -0.42;
      rForeX = -0.68;
      rArmZ = 0.1;
      lArmX = -0.42;
      lForeX = -0.68;
      lArmZ = -0.1;
      targetSmile = 0.36;
    } else if (this.state === 'wave') {
      rArmX = -1.95;
      rArmZ = -0.58 + Math.sin(t * 8.2) * 0.22;
      rForeX = -0.45;
      rForeZ = -0.22 + Math.sin(t * 8.2) * 0.26;
      lArmX = -0.18;
      lForeX = -0.32;
      headZ = 0.06 * Math.sin(t * 3.5);
      browLift = 0.014;
      targetSmile = 0.85;
    } else if (this.state === 'nod') {
      headX += 0.2 * Math.abs(Math.sin(t * 6.0));
      browLift = 0.01;
      targetSmile = 0.68;
    } else if (this.state === 'smile') {
      targetSmile = 0.92;
      browLift = 0.012;
      headZ = 0.05;
    } else if (this.state === 'glasses') {
      // Rover-style playful glasses touch gesture
      rArmX = -1.45;
      rArmZ = -0.12;
      rForeX = -1.35;
      rForeZ = 0.25;
      headZ = -0.05;
      browLift = 0.015;
      targetSmile = 0.55;
    } else if (this.state === 'listening') {
      headZ = 0.11;
      headX -= 0.07;
      torsoTiltX = 0.08;
      browLift = 0.02;
      rArmX = -0.35;
      rForeX = -0.65;
      targetSmile = 0.4;
    } else if (this.state === 'thinking') {
      headY = -0.24 + Math.sin(t * 1.5) * 0.06;
      headX = -0.14;
      headZ = -0.08;
      browTilt = 0.16;
      rArmX = -1.25;
      rArmZ = -0.08;
      rForeX = -1.42; // Hand thoughtfully near chin
      targetSmile = 0.12;
    } else if (this.state === 'speaking') {
      headY += Math.sin(t * 3.6) * 0.1;
      headX += Math.sin(t * 5.2) * 0.045;
      browLift = 0.008 + Math.abs(Math.sin(t * 4.2)) * 0.008;
      // Expressive welcoming hand gestures matching uploaded photo
      rArmX = -0.62 + Math.sin(t * 4.2) * 0.18;
      rArmZ = -0.18 + Math.cos(t * 3.4) * 0.1;
      rForeX = -0.78 + Math.sin(t * 4.6) * 0.16;
      lArmX = -0.38 + Math.cos(t * 3.6) * 0.1;
      lForeX = -0.65 + Math.sin(t * 3.8) * 0.12;
      targetSmile = 0.52;
    }

    // Smoothly interpolate Root X/Yaw, Pelvis Y/Yaw/Roll & Canvas Edge Fade
    this.rootGroup.position.x = THREE.MathUtils.lerp(this.rootGroup.position.x, this.currentX, dt * 8);
    this.currentRootYawY = THREE.MathUtils.lerp(this.currentRootYawY, rootYawY, dt * 7.5);
    this.rootGroup.rotation.y = this.currentRootYawY;
    this.stageOpacity = THREE.MathUtils.lerp(this.stageOpacity, targetOpacity, dt * 9);
    this.renderer.domElement.style.opacity = this.stageOpacity.toFixed(3);

    this.shadowDisc.position.x = 0;
    this.shadowDisc.scale.setScalar(this.isSitting ? 1.15 : 0.95);

    this.pelvisGroup.position.y = THREE.MathUtils.lerp(this.pelvisGroup.position.y, pelvisY, dt * 7);
    this.pelvisGroup.rotation.y = THREE.MathUtils.lerp(this.pelvisGroup.rotation.y, pelvisYawY, dt * 7);
    this.pelvisGroup.rotation.z = THREE.MathUtils.lerp(this.pelvisGroup.rotation.z, pelvisRollZ, dt * 7);
    this.torsoGroup.rotation.x = THREE.MathUtils.lerp(this.torsoGroup.rotation.x, torsoTiltX, dt * 7);
    this.torsoGroup.rotation.y = THREE.MathUtils.lerp(this.torsoGroup.rotation.y, torsoYawY, dt * 7);

    // Legs, Knees & Dress Shoes
    this.rightLegGroup.rotation.x = THREE.MathUtils.lerp(this.rightLegGroup.rotation.x, rLegX, dt * 9);
    this.rightKneeGroup.rotation.x = THREE.MathUtils.lerp(this.rightKneeGroup.rotation.x, rKneeX, dt * 9);
    this.rightFootGroup.rotation.x = THREE.MathUtils.lerp(this.rightFootGroup.rotation.x, rFootX, dt * 9);
    this.leftLegGroup.rotation.x = THREE.MathUtils.lerp(this.leftLegGroup.rotation.x, lLegX, dt * 9);
    this.leftKneeGroup.rotation.x = THREE.MathUtils.lerp(this.leftKneeGroup.rotation.x, lKneeX, dt * 9);
    this.leftFootGroup.rotation.x = THREE.MathUtils.lerp(this.leftFootGroup.rotation.x, lFootX, dt * 9);

    // Head, Eyes, Brows
    this.headGroup.rotation.y = THREE.MathUtils.lerp(this.headGroup.rotation.y, headY, dt * 6);
    this.headGroup.rotation.x = THREE.MathUtils.lerp(this.headGroup.rotation.x, headX, dt * 6);
    this.headGroup.rotation.z = THREE.MathUtils.lerp(this.headGroup.rotation.z, headZ, dt * 6);

    this.leftPupil.position.x = THREE.MathUtils.lerp(this.leftPupil.position.x, this.pointerX * 0.011, dt * 8);
    this.rightPupil.position.x = THREE.MathUtils.lerp(this.rightPupil.position.x, this.pointerX * 0.011, dt * 8);
    this.leftPupil.position.y = THREE.MathUtils.lerp(this.leftPupil.position.y, -this.pointerY * 0.008, dt * 8);
    this.rightPupil.position.y = THREE.MathUtils.lerp(this.rightPupil.position.y, -this.pointerY * 0.008, dt * 8);

    this.leftBrow.position.y = THREE.MathUtils.lerp(this.leftBrow.position.y, 0.112 + browLift, dt * 8);
    this.rightBrow.position.y = THREE.MathUtils.lerp(this.rightBrow.position.y, 0.112 + browLift, dt * 8);
    this.leftBrow.rotation.z = THREE.MathUtils.lerp(this.leftBrow.rotation.z, -browTilt, dt * 8);
    this.rightBrow.rotation.z = THREE.MathUtils.lerp(this.rightBrow.rotation.z, browTilt, dt * 8);

    // Smile + Lip-Sync Animation
    this.smileAmount = THREE.MathUtils.lerp(this.smileAmount, targetSmile, dt * 6);
    const targetSpeak = this.isSpeaking ? 1 : 0;
    this.speakIntensity = THREE.MathUtils.lerp(this.speakIntensity, targetSpeak, dt * 11);
    const lipOsc = (0.35 + 0.65 * Math.abs(Math.sin(t * 14.5) * Math.cos(t * 7.2))) * this.speakIntensity;

    this.upperLip.scale.x = 1 + this.smileAmount * 0.16;
    this.mouthOpening.scale.y = 0.06 + lipOsc * 0.78;
    this.lowerLip.position.y = 0.008 - lipOsc * 0.028 - this.smileAmount * 0.006;

    // Arms
    this.rightArmGroup.rotation.x = THREE.MathUtils.lerp(this.rightArmGroup.rotation.x, rArmX, dt * 7);
    this.rightArmGroup.rotation.z = THREE.MathUtils.lerp(this.rightArmGroup.rotation.z, rArmZ, dt * 7);
    this.rightForearmGroup.rotation.x = THREE.MathUtils.lerp(this.rightForearmGroup.rotation.x, rForeX, dt * 7);
    this.rightForearmGroup.rotation.z = THREE.MathUtils.lerp(this.rightForearmGroup.rotation.z, rForeZ, dt * 7);

    this.leftArmGroup.rotation.x = THREE.MathUtils.lerp(this.leftArmGroup.rotation.x, lArmX, dt * 7);
    this.leftArmGroup.rotation.z = THREE.MathUtils.lerp(this.leftArmGroup.rotation.z, lArmZ, dt * 7);
    this.leftForearmGroup.rotation.x = THREE.MathUtils.lerp(this.leftForearmGroup.rotation.x, lForeX, dt * 7);
    this.leftForearmGroup.rotation.z = THREE.MathUtils.lerp(this.leftForearmGroup.rotation.z, lForeZ, dt * 7);

    this.renderer.render(this.scene, this.camera);
  };

  public dispose() {
    this.disposed = true;
    if (this.rafId !== null) cancelAnimationFrame(this.rafId);
    window.removeEventListener('pointermove', this.boundPointerMove);
    window.removeEventListener('resize', this.boundResize);
    this.renderer.dispose();
  }
}
