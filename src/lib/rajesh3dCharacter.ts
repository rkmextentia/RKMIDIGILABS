import * as THREE from 'three';

export type RajeshMood = 'idle' | 'greeting' | 'listening' | 'thinking' | 'speaking' | 'happy';

export class Rajesh3DCharacter {
  private container: HTMLElement;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private renderer: THREE.WebGLRenderer;
  private clock = new THREE.Clock();
  private rafId: number | null = null;
  private disposed = false;

  // Rig groups
  private rootGroup = new THREE.Group();
  private torsoGroup = new THREE.Group();
  private headGroup = new THREE.Group();
  private rightArmGroup = new THREE.Group();
  private rightForearmGroup = new THREE.Group();
  private leftArmGroup = new THREE.Group();
  private leftForearmGroup = new THREE.Group();
  private tabletScreenMesh!: THREE.Mesh;
  private haloRing!: THREE.Mesh;

  // Facial controls
  private leftEyelid!: THREE.Mesh;
  private rightEyelid!: THREE.Mesh;
  private leftPupil!: THREE.Mesh;
  private rightPupil!: THREE.Mesh;
  private leftBrow!: THREE.Mesh;
  private rightBrow!: THREE.Mesh;
  private mouthOpening!: THREE.Mesh;
  private lowerLip!: THREE.Mesh;

  // Animation states
  private mood: RajeshMood = 'idle';
  private moodTimer = 0;
  private pointerX = 0;
  private pointerY = 0;
  private blinkTimer = 2.6;
  private blinkProgress = 0;
  private isBlinking = false;
  private speakIntensity = 0;

  private boundPointerMove: (e: PointerEvent) => void;
  private boundResize: () => void;

  constructor(container: HTMLElement) {
    this.container = container;

    const width = Math.max(container.clientWidth || 340, 200);
    const height = Math.max(container.clientHeight || 200, 160);

    this.scene = new THREE.Scene();

    this.camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
    this.camera.position.set(0, 1.32, 3.65);
    this.camera.lookAt(0, 1.15, 0);

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(width, height);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;
    container.innerHTML = '';
    container.appendChild(this.renderer.domElement);

    this.setupLighting();
    this.buildEnvironment();
    this.buildCharacter();

    this.scene.add(this.rootGroup);

    this.boundPointerMove = (e: PointerEvent) => {
      const rect = this.container.getBoundingClientRect();
      const cx = rect.left + rect.width * 0.5;
      const cy = rect.top + rect.height * 0.45;
      const nx = THREE.MathUtils.clamp((e.clientX - cx) / 420, -1, 1);
      const ny = THREE.MathUtils.clamp((e.clientY - cy) / 360, -1, 1);
      this.pointerX = nx;
      this.pointerY = ny;
    };

    this.boundResize = () => this.resize();
    window.addEventListener('pointermove', this.boundPointerMove, { passive: true });
    window.addEventListener('resize', this.boundResize);

    this.setMood('greeting', 2.4);
    this.animate();
  }

  private setupLighting() {
    const ambient = new THREE.AmbientLight(0xdbeafe, 1.05);
    this.scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xfff4ea, 1.85);
    keyLight.position.set(2.2, 3.5, 3.8);
    this.scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0x60a5fa, 0.95);
    fillLight.position.set(-2.6, 1.8, 2.2);
    this.scene.add(fillLight);

    const cyberRim = new THREE.PointLight(0x38bdf8, 2.4, 8);
    cyberRim.position.set(-1.3, 2.1, -1.6);
    this.scene.add(cyberRim);

    const tabletGlow = new THREE.PointLight(0x38bdf8, 1.1, 2.5);
    tabletGlow.position.set(-0.55, 0.92, 0.85);
    this.scene.add(tabletGlow);
  }

  private buildEnvironment() {
    // Glowing holographic cyber pedestal ring beneath character
    const haloGeo = new THREE.TorusGeometry(0.92, 0.018, 12, 64);
    const haloMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.45,
    });
    this.haloRing = new THREE.Mesh(haloGeo, haloMat);
    this.haloRing.rotation.x = Math.PI * 0.48;
    this.haloRing.position.set(0, 0.36, -0.15);
    this.rootGroup.add(this.haloRing);

    const outerRingGeo = new THREE.TorusGeometry(1.12, 0.01, 10, 72);
    const outerRingMat = new THREE.MeshBasicMaterial({
      color: 0x2563eb,
      transparent: true,
      opacity: 0.3,
    });
    const outerRing = new THREE.Mesh(outerRingGeo, outerRingMat);
    outerRing.rotation.x = Math.PI * 0.48;
    outerRing.position.set(0, 0.34, -0.15);
    this.rootGroup.add(outerRing);
  }

  private buildCharacter() {
    const suitMat = new THREE.MeshStandardMaterial({
      color: 0x132b5e, // Deep royal navy blazer matching uploaded image
      roughness: 0.56,
      metalness: 0.08,
    });
    const lapelMat = new THREE.MeshStandardMaterial({
      color: 0x0e214a,
      roughness: 0.5,
      metalness: 0.1,
    });
    const shirtMat = new THREE.MeshStandardMaterial({
      color: 0x9ac7fa, // Light blue dress shirt
      roughness: 0.52,
      metalness: 0.04,
    });
    const pocketSquareMat = new THREE.MeshStandardMaterial({
      color: 0x60a5fa,
      roughness: 0.45,
    });
    const skinMat = new THREE.MeshStandardMaterial({
      color: 0xd99b76, // Warm realistic skin tone
      roughness: 0.54,
      metalness: 0.02,
    });
    const hairSilverMat = new THREE.MeshStandardMaterial({
      color: 0xcfd5df, // Salt-and-pepper wavy silver hair
      roughness: 0.72,
      metalness: 0.05,
    });
    const hairSlateMat = new THREE.MeshStandardMaterial({
      color: 0x7e8796, // Darker salt-and-pepper underlayer
      roughness: 0.78,
    });
    const frameMat = new THREE.MeshStandardMaterial({
      color: 0x151821, // Rectangular dark glasses frames
      roughness: 0.28,
      metalness: 0.35,
    });
    const lensMat = new THREE.MeshPhysicalMaterial({
      color: 0xe0f2fe,
      transparent: true,
      opacity: 0.22,
      roughness: 0.05,
      metalness: 0.1,
      reflectivity: 0.9,
    });

    // 1. Torso & Tailored Navy Blazer
    this.torsoGroup.position.set(0, 0.72, 0);
    const jacketGeo = new THREE.CylinderGeometry(0.36, 0.42, 0.72, 24);
    const jacket = new THREE.Mesh(jacketGeo, suitMat);
    jacket.scale.set(1.12, 1, 0.72);
    this.torsoGroup.add(jacket);

    // Light blue shirt insert
    const shirtGeo = new THREE.CylinderGeometry(0.17, 0.12, 0.52, 16);
    const shirt = new THREE.Mesh(shirtGeo, shirtMat);
    shirt.position.set(0, 0.12, 0.16);
    shirt.scale.set(1.1, 1, 0.55);
    this.torsoGroup.add(shirt);

    // Shirt collar left & right
    const collarGeo = new THREE.BoxGeometry(0.11, 0.09, 0.04);
    const lCollar = new THREE.Mesh(collarGeo, shirtMat);
    lCollar.position.set(-0.08, 0.37, 0.14);
    lCollar.rotation.set(0.35, 0.35, -0.35);
    const rCollar = new THREE.Mesh(collarGeo, shirtMat);
    rCollar.position.set(0.08, 0.37, 0.14);
    rCollar.rotation.set(0.35, -0.35, 0.35);
    this.torsoGroup.add(lCollar, rCollar);

    // Shirt buttons
    const btnGeo = new THREE.SphereGeometry(0.015, 10, 10);
    const btnMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.3 });
    for (let i = 0; i < 2; i++) {
      const btn = new THREE.Mesh(btnGeo, btnMat);
      btn.position.set(0, 0.2 - i * 0.14, 0.27);
      this.torsoGroup.add(btn);
    }

    // Blazer lapels
    const lapelGeo = new THREE.BoxGeometry(0.11, 0.44, 0.05);
    const leftLapel = new THREE.Mesh(lapelGeo, lapelMat);
    leftLapel.position.set(-0.14, 0.15, 0.22);
    leftLapel.rotation.set(-0.08, 0.24, -0.26);
    const rightLapel = new THREE.Mesh(lapelGeo, lapelMat);
    rightLapel.position.set(0.14, 0.15, 0.22);
    rightLapel.rotation.set(-0.08, -0.24, 0.26);
    this.torsoGroup.add(leftLapel, rightLapel);

    // Pocket square on viewer's right (character's left chest)
    const sqGeo = new THREE.BoxGeometry(0.09, 0.04, 0.02);
    const sq = new THREE.Mesh(sqGeo, pocketSquareMat);
    sq.position.set(-0.22, 0.15, 0.245);
    sq.rotation.z = -0.18;
    this.torsoGroup.add(sq);

    // Shoulders
    const shoulderGeo = new THREE.SphereGeometry(0.14, 16, 16);
    const lShoulder = new THREE.Mesh(shoulderGeo, suitMat);
    lShoulder.position.set(-0.39, 0.28, 0);
    const rShoulder = new THREE.Mesh(shoulderGeo, suitMat);
    rShoulder.position.set(0.39, 0.28, 0);
    this.torsoGroup.add(lShoulder, rShoulder);

    // Neck
    const neckGeo = new THREE.CylinderGeometry(0.11, 0.125, 0.18, 16);
    const neck = new THREE.Mesh(neckGeo, skinMat);
    neck.position.set(0, 0.42, 0.01);
    this.torsoGroup.add(neck);

    // 2. Head Group (Face + Curly Silver Hair + Glasses + Eyes/Blinking + Mouth)
    this.headGroup.position.set(0, 0.72, 0.03);
    this.torsoGroup.add(this.headGroup);

    // Sculpted Head Base
    const headGeo = new THREE.SphereGeometry(0.305, 32, 32);
    const headMesh = new THREE.Mesh(headGeo, skinMat);
    headMesh.scale.set(0.94, 1.07, 0.96);
    this.headGroup.add(headMesh);

    // Soft Chin / Jaw definition
    const jawGeo = new THREE.SphereGeometry(0.18, 20, 20);
    const jawMesh = new THREE.Mesh(jawGeo, skinMat);
    jawMesh.position.set(0, -0.15, 0.09);
    jawMesh.scale.set(1.05, 0.85, 0.92);
    this.headGroup.add(jawMesh);

    // Ears
    const earGeo = new THREE.SphereGeometry(0.068, 14, 14);
    const lEar = new THREE.Mesh(earGeo, skinMat);
    lEar.position.set(-0.285, -0.02, -0.01);
    lEar.scale.set(0.45, 0.85, 0.65);
    const rEar = new THREE.Mesh(earGeo, skinMat);
    rEar.position.set(0.285, -0.02, -0.01);
    rEar.scale.set(0.45, 0.85, 0.65);
    this.headGroup.add(lEar, rEar);

    // Nose Bridge + Rounded Tip
    const noseGeo = new THREE.ConeGeometry(0.042, 0.11, 14);
    const nose = new THREE.Mesh(noseGeo, skinMat);
    nose.position.set(0, -0.03, 0.29);
    nose.rotation.x = Math.PI * 0.42;
    this.headGroup.add(nose);

    const noseTip = new THREE.Mesh(new THREE.SphereGeometry(0.034, 12, 12), skinMat);
    noseTip.position.set(0, -0.055, 0.325);
    this.headGroup.add(noseTip);

    // Curly/Wavy Silver-Grey Hair Clusters (preserving signature voluminous curly coiffure)
    const hairGroup = new THREE.Group();
    const curls: Array<[number, number, number, number, boolean?]> = [
      [0, 0.29, 0.03, 0.16, false],
      [-0.12, 0.27, 0.09, 0.125, false],
      [0.12, 0.27, 0.09, 0.125, false],
      [-0.21, 0.21, 0.03, 0.11, true],
      [0.21, 0.21, 0.03, 0.11, true],
      [0.02, 0.32, -0.05, 0.145, false],
      [-0.14, 0.25, -0.1, 0.12, true],
      [0.14, 0.25, -0.1, 0.12, true],
      [-0.25, 0.12, -0.03, 0.095, true],
      [0.25, 0.12, -0.03, 0.095, true],
      [-0.06, 0.28, 0.17, 0.095, false],
      [0.07, 0.29, 0.16, 0.095, false],
      [0, 0.18, -0.22, 0.16, true],
      [-0.16, 0.11, -0.18, 0.12, true],
      [0.16, 0.11, -0.18, 0.12, true],
      [-0.26, 0.02, -0.08, 0.075, true],
      [0.26, 0.02, -0.08, 0.075, true],
    ];
    curls.forEach(([x, y, z, r, dark]) => {
      const m = new THREE.Mesh(
        new THREE.SphereGeometry(r, 14, 14),
        dark ? hairSlateMat : hairSilverMat
      );
      m.position.set(x, y, z);
      m.scale.set(1.06, 0.92, 1.04);
      hairGroup.add(m);
    });
    this.headGroup.add(hairGroup);

    // Eyes (Whites + Irises + Eyelids for realistic blinking)
    const eyeWhiteGeo = new THREE.SphereGeometry(0.044, 16, 16);
    const eyeWhiteMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.2 });
    const pupilGeo = new THREE.SphereGeometry(0.024, 14, 14);
    const pupilMat = new THREE.MeshStandardMaterial({ color: 0x261812, roughness: 0.15 });
    const eyelidGeo = new THREE.SphereGeometry(0.047, 16, 16, 0, Math.PI * 2, 0, Math.PI * 0.55);

    // Character's right eye (viewer left: x = -0.105)
    const rightEyeSocket = new THREE.Group();
    rightEyeSocket.position.set(-0.102, 0.045, 0.255);
    const rEyeWhite = new THREE.Mesh(eyeWhiteGeo, eyeWhiteMat);
    rEyeWhite.scale.set(1, 0.85, 0.72);
    this.rightPupil = new THREE.Mesh(pupilGeo, pupilMat);
    this.rightPupil.position.set(0, 0, 0.024);
    this.rightEyelid = new THREE.Mesh(eyelidGeo, skinMat);
    this.rightEyelid.rotation.x = -Math.PI * 0.48;
    rightEyeSocket.add(rEyeWhite, this.rightPupil, this.rightEyelid);
    this.headGroup.add(rightEyeSocket);

    // Character's left eye (viewer right: x = +0.105)
    const leftEyeSocket = new THREE.Group();
    leftEyeSocket.position.set(0.102, 0.045, 0.255);
    const lEyeWhite = new THREE.Mesh(eyeWhiteGeo, eyeWhiteMat);
    lEyeWhite.scale.set(1, 0.85, 0.72);
    this.leftPupil = new THREE.Mesh(pupilGeo, pupilMat);
    this.leftPupil.position.set(0, 0, 0.024);
    this.leftEyelid = new THREE.Mesh(eyelidGeo, skinMat);
    this.leftEyelid.rotation.x = -Math.PI * 0.48;
    leftEyeSocket.add(lEyeWhite, this.leftPupil, this.leftEyelid);
    this.headGroup.add(leftEyeSocket);

    // Expressive Eyebrows
    const browGeo = new THREE.BoxGeometry(0.095, 0.022, 0.025);
    const browMat = new THREE.MeshStandardMaterial({ color: 0x1e222d, roughness: 0.7 });
    this.rightBrow = new THREE.Mesh(browGeo, browMat);
    this.rightBrow.position.set(-0.105, 0.118, 0.268);
    this.rightBrow.rotation.z = 0.06;
    this.leftBrow = new THREE.Mesh(browGeo, browMat);
    this.leftBrow.position.set(0.105, 0.118, 0.268);
    this.leftBrow.rotation.z = -0.06;
    this.headGroup.add(this.rightBrow, this.leftBrow);

    // Rectangular Dark Glasses (Signature accessory)
    const glassesGroup = new THREE.Group();
    glassesGroup.position.set(0, 0.042, 0.312);

    const buildRim = (cx: number) => {
      const g = new THREE.Group();
      g.position.set(cx, 0, 0);
      const topBar = new THREE.Mesh(new THREE.BoxGeometry(0.145, 0.015, 0.016), frameMat);
      topBar.position.set(0, 0.046, 0);
      const botBar = new THREE.Mesh(new THREE.BoxGeometry(0.145, 0.011, 0.014), frameMat);
      botBar.position.set(0, -0.046, 0);
      const lBar = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.095, 0.014), frameMat);
      lBar.position.set(-0.072, 0, 0);
      const rBar = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.095, 0.014), frameMat);
      rBar.position.set(0.072, 0, 0);
      const lens = new THREE.Mesh(new THREE.PlaneGeometry(0.135, 0.082), lensMat);
      g.add(topBar, botBar, lBar, rBar, lens);
      return g;
    };

    glassesGroup.add(buildRim(-0.104));
    glassesGroup.add(buildRim(0.104));

    const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.066, 0.013, 0.014), frameMat);
    bridge.position.set(0, 0.025, 0);
    glassesGroup.add(bridge);

    // Glasses temples back to ears
    const templeGeo = new THREE.BoxGeometry(0.01, 0.014, 0.28);
    const rTemple = new THREE.Mesh(templeGeo, frameMat);
    rTemple.position.set(-0.19, 0.025, -0.14);
    rTemple.rotation.y = -0.18;
    const lTemple = new THREE.Mesh(templeGeo, frameMat);
    lTemple.position.set(0.19, 0.025, -0.14);
    lTemple.rotation.y = 0.18;
    glassesGroup.add(rTemple, lTemple);
    this.headGroup.add(glassesGroup);

    // Friendly Mouth & Lip-Sync Opening
    const mouthGroup = new THREE.Group();
    mouthGroup.position.set(0, -0.15, 0.268);

    const upperLip = new THREE.Mesh(
      new THREE.TorusGeometry(0.056, 0.01, 8, 20, Math.PI),
      new THREE.MeshStandardMaterial({ color: 0xa86452, roughness: 0.5 })
    );
    upperLip.rotation.z = Math.PI;
    upperLip.position.set(0, 0.016, 0);
    mouthGroup.add(upperLip);

    this.lowerLip = new THREE.Mesh(
      new THREE.TorusGeometry(0.052, 0.011, 8, 20, Math.PI),
      new THREE.MeshStandardMaterial({ color: 0xb8705d, roughness: 0.45 })
    );
    this.lowerLip.rotation.z = Math.PI;
    this.lowerLip.position.set(0, 0.008, 0);
    mouthGroup.add(this.lowerLip);

    this.mouthOpening = new THREE.Mesh(
      new THREE.SphereGeometry(0.036, 14, 12),
      new THREE.MeshBasicMaterial({ color: 0x3b1818 })
    );
    this.mouthOpening.scale.set(1.25, 0.08, 0.35);
    this.mouthOpening.position.set(0, -0.008, -0.002);
    mouthGroup.add(this.mouthOpening);
    this.headGroup.add(mouthGroup);

    // 3. Articulated Right Arm (Viewer's Left - Welcoming / Waving Hand from Portrait)
    this.rightArmGroup.position.set(-0.42, 0.24, 0.02);
    const upperArmGeo = new THREE.CylinderGeometry(0.095, 0.082, 0.36, 14);
    const rUpperArm = new THREE.Mesh(upperArmGeo, suitMat);
    rUpperArm.position.set(0, -0.16, 0);
    this.rightArmGroup.add(rUpperArm);

    this.rightForearmGroup.position.set(0, -0.34, 0);
    const forearmGeo = new THREE.CylinderGeometry(0.078, 0.068, 0.34, 14);
    const rForearm = new THREE.Mesh(forearmGeo, suitMat);
    rForearm.position.set(0, -0.15, 0);
    this.rightForearmGroup.add(rForearm);

    // Shirt cuff & welcoming hand
    const cuffGeo = new THREE.CylinderGeometry(0.07, 0.07, 0.04, 14);
    const rCuff = new THREE.Mesh(cuffGeo, shirtMat);
    rCuff.position.set(0, -0.33, 0);
    this.rightForearmGroup.add(rCuff);

    const handGeo = new THREE.SphereGeometry(0.072, 14, 14);
    const rHand = new THREE.Mesh(handGeo, skinMat);
    rHand.position.set(0, -0.4, 0.015);
    rHand.scale.set(0.95, 1.15, 0.55);
    this.rightForearmGroup.add(rHand);
    this.rightArmGroup.add(this.rightForearmGroup);
    this.torsoGroup.add(this.rightArmGroup);

    // 4. Articulated Left Arm (Viewer's Right - Holding Glowing Cyber Tablet)
    this.leftArmGroup.position.set(0.42, 0.24, 0.02);
    const lUpperArm = new THREE.Mesh(upperArmGeo, suitMat);
    lUpperArm.position.set(0, -0.16, 0);
    this.leftArmGroup.add(lUpperArm);

    this.leftForearmGroup.position.set(0, -0.34, 0);
    const lForearm = new THREE.Mesh(forearmGeo, suitMat);
    lForearm.position.set(0, -0.15, 0);
    this.leftForearmGroup.add(lForearm);

    const lCuff = new THREE.Mesh(cuffGeo, shirtMat);
    lCuff.position.set(0, -0.33, 0);
    this.leftForearmGroup.add(lCuff);

    const lHand = new THREE.Mesh(handGeo, skinMat);
    lHand.position.set(0, -0.4, 0.015);
    lHand.scale.set(0.95, 1.15, 0.55);
    this.leftForearmGroup.add(lHand);

    // Cyber Tablet prop in left hand
    const tabletGroup = new THREE.Group();
    tabletGroup.position.set(-0.08, -0.42, 0.14);
    tabletGroup.rotation.set(-0.35, -0.45, 0.15);

    const tabletBody = new THREE.Mesh(
      new THREE.BoxGeometry(0.32, 0.42, 0.022),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.25, metalness: 0.75 })
    );
    this.tabletScreenMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(0.28, 0.37),
      new THREE.MeshBasicMaterial({ color: 0x0ea5e9, transparent: true, opacity: 0.85 })
    );
    this.tabletScreenMesh.position.z = 0.013;
    tabletGroup.add(tabletBody, this.tabletScreenMesh);
    this.leftForearmGroup.add(tabletGroup);

    this.leftArmGroup.add(this.leftForearmGroup);
    this.torsoGroup.add(this.leftArmGroup);

    this.rootGroup.add(this.torsoGroup);
  }

  public setMood(mood: RajeshMood, durationSec = 0) {
    this.mood = mood;
    this.moodTimer = durationSec;
  }

  public setSpeaking(active: boolean) {
    if (active) {
      this.mood = 'speaking';
      this.moodTimer = 0;
    } else if (this.mood === 'speaking') {
      this.mood = 'idle';
    }
  }

  public resize() {
    if (this.disposed) return;
    const width = Math.max(this.container.clientWidth || 340, 200);
    const height = Math.max(this.container.clientHeight || 200, 160);
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
  }

  private animate = () => {
    if (this.disposed) return;
    this.rafId = requestAnimationFrame(this.animate);

    const dt = Math.min(this.clock.getDelta(), 0.05);
    const t = this.clock.getElapsedTime();

    if (this.moodTimer > 0) {
      this.moodTimer -= dt;
      if (this.moodTimer <= 0) {
        this.mood = 'idle';
      }
    }

    // 1. Natural Randomized Eye Blinking
    this.blinkTimer -= dt;
    if (this.blinkTimer <= 0 && !this.isBlinking) {
      this.isBlinking = true;
      this.blinkProgress = 0;
    }
    let blinkAmount = 0;
    if (this.isBlinking) {
      this.blinkProgress += dt * 7.5;
      blinkAmount = Math.sin(Math.min(this.blinkProgress, Math.PI));
      if (this.blinkProgress >= Math.PI) {
        this.isBlinking = false;
        this.blinkTimer = 2.4 + Math.random() * 3.1;
      }
    }
    const lidPitch = THREE.MathUtils.lerp(-Math.PI * 0.48, 0.14, blinkAmount);
    this.leftEyelid.rotation.x = lidPitch;
    this.rightEyelid.rotation.x = lidPitch;

    // 2. Subtle Breathing & Floating Rover Motion
    this.torsoGroup.position.y = 0.72 + Math.sin(t * 1.9) * 0.014;
    this.haloRing.rotation.z = t * 0.35;

    // 3. Head Gaze Tracking + Mood Expressiveness
    let targetHeadY = this.pointerX * 0.24;
    let targetHeadX = this.pointerY * 0.12;
    let targetHeadZ = 0;
    let browLift = 0;
    let browTilt = 0.06;

    // Arms baseline (mirroring reference photo stance: welcoming right palm forward, left holding tablet)
    let rArmX = -0.58;
    let rArmZ = 0.14;
    let rForeX = -0.62;
    let rForeZ = 0.12;
    let lArmX = -0.25;
    let lArmZ = -0.15;
    let lForeX = -0.82;

    if (this.mood === 'greeting' || this.mood === 'happy') {
      rArmX = -1.15;
      rArmZ = 0.45 + Math.sin(t * 7.2) * 0.24;
      rForeX = -0.78;
      rForeZ = Math.sin(t * 7.2) * 0.18;
      targetHeadZ = 0.06 * Math.sin(t * 3.6);
      browLift = 0.014;
      this.torsoGroup.position.y += Math.abs(Math.sin(t * 4.5)) * 0.025;
    } else if (this.mood === 'listening') {
      targetHeadZ = 0.1;
      targetHeadX -= 0.06;
      browLift = 0.02;
      rArmX = -0.42;
      rForeX = -0.75;
    } else if (this.mood === 'thinking') {
      targetHeadY = -0.22 + Math.sin(t * 1.4) * 0.06;
      targetHeadX = -0.12;
      targetHeadZ = -0.09;
      browTilt = 0.18;
      lArmX = -0.42;
      lForeX = -0.95 + Math.sin(t * 3) * 0.05;
      rArmX = -0.75;
      rForeX = -1.05;
    } else if (this.mood === 'speaking') {
      targetHeadY += Math.sin(t * 3.8) * 0.09;
      targetHeadX += Math.sin(t * 5.2) * 0.04;
      browLift = 0.008 + Math.abs(Math.sin(t * 4)) * 0.008;
      rArmX = -0.68 + Math.sin(t * 4.2) * 0.16;
      rArmZ = 0.24 + Math.cos(t * 3.5) * 0.12;
      rForeX = -0.66 + Math.sin(t * 4.8) * 0.14;
    }

    // Smoothly apply Head & Brows
    this.headGroup.rotation.y = THREE.MathUtils.lerp(this.headGroup.rotation.y, targetHeadY, dt * 6);
    this.headGroup.rotation.x = THREE.MathUtils.lerp(this.headGroup.rotation.x, targetHeadX, dt * 6);
    this.headGroup.rotation.z = THREE.MathUtils.lerp(this.headGroup.rotation.z, targetHeadZ, dt * 6);

    this.leftPupil.position.x = THREE.MathUtils.lerp(this.leftPupil.position.x, this.pointerX * 0.011, dt * 8);
    this.rightPupil.position.x = THREE.MathUtils.lerp(this.rightPupil.position.x, this.pointerX * 0.011, dt * 8);

    this.leftBrow.position.y = THREE.MathUtils.lerp(this.leftBrow.position.y, 0.118 + browLift, dt * 8);
    this.rightBrow.position.y = THREE.MathUtils.lerp(this.rightBrow.position.y, 0.118 + browLift, dt * 8);
    this.leftBrow.rotation.z = THREE.MathUtils.lerp(this.leftBrow.rotation.z, -browTilt, dt * 8);
    this.rightBrow.rotation.z = THREE.MathUtils.lerp(this.rightBrow.rotation.z, browTilt, dt * 8);

    // 4. Mouth Lip-Sync Animation
    const targetSpeak = this.mood === 'speaking' ? 1 : 0;
    this.speakIntensity = THREE.MathUtils.lerp(this.speakIntensity, targetSpeak, dt * 10);
    const lipOsc = (0.35 + 0.65 * Math.abs(Math.sin(t * 14.5) * Math.cos(t * 7.2))) * this.speakIntensity;
    this.mouthOpening.scale.y = 0.08 + lipOsc * 0.72;
    this.lowerLip.position.y = 0.008 - lipOsc * 0.028;

    // 5. Smoothly apply Arms & Cyber Tablet pulse
    this.rightArmGroup.rotation.x = THREE.MathUtils.lerp(this.rightArmGroup.rotation.x, rArmX, dt * 6);
    this.rightArmGroup.rotation.z = THREE.MathUtils.lerp(this.rightArmGroup.rotation.z, rArmZ, dt * 6);
    this.rightForearmGroup.rotation.x = THREE.MathUtils.lerp(this.rightForearmGroup.rotation.x, rForeX, dt * 6);
    this.rightForearmGroup.rotation.z = THREE.MathUtils.lerp(this.rightForearmGroup.rotation.z, rForeZ, dt * 6);

    this.leftArmGroup.rotation.x = THREE.MathUtils.lerp(this.leftArmGroup.rotation.x, lArmX, dt * 6);
    this.leftArmGroup.rotation.z = THREE.MathUtils.lerp(this.leftArmGroup.rotation.z, lArmZ, dt * 6);
    this.leftForearmGroup.rotation.x = THREE.MathUtils.lerp(this.leftForearmGroup.rotation.x, lForeX, dt * 6);

    const screenMat = this.tabletScreenMesh.material as THREE.MeshBasicMaterial;
    screenMat.opacity = this.mood === 'thinking' || this.mood === 'speaking'
      ? 0.65 + Math.abs(Math.sin(t * 5)) * 0.35
      : 0.75;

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
