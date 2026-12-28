import { publicPath } from '@/config/public-path';
import {
  AdditiveBlending, BackSide, BufferGeometry, CatmullRomCurve3, Color, Group, Line, LineBasicMaterial,
  Mesh, MeshBasicMaterial, PerspectiveCamera, Scene, ShaderMaterial, SphereGeometry,
  SRGBColorSpace, TextureLoader, Vector3, WebGLRenderer,
} from 'three';

export type GlobeController = {
  setVisible: (visible: boolean) => void;
  setRoutes: (visible: boolean) => void;
  setDolly: (distance: number) => void;
  rotate: (degrees: number) => void;
  zoom: (change: number) => void;
  reset: () => void;
  dispose: () => void;
};

const origin = { lat: 39, lon: 35 };
const defaultDistance = 3.55;
const degrees = Math.PI / 180;

function worldPoint(lat: number, lon: number, radius = 1) {
  const theta = (lon + 180) * degrees;
  const phi = lat * degrees;
  return new Vector3(
    -Math.cos(theta) * Math.cos(phi),
    Math.sin(phi),
    Math.sin(theta) * Math.cos(phi),
  ).multiplyScalar(radius);
}

const sphereVertex = `
  varying vec2 mapUv;
  varying vec3 worldNormal;
  varying vec3 worldPosition;
  void main() {
    mapUv = uv;
    worldNormal = normalize(mat3(modelMatrix) * normal);
    vec4 point = modelMatrix * vec4(position, 1.0);
    worldPosition = point.xyz;
    gl_Position = projectionMatrix * viewMatrix * point;
  }
`;

const earthFragment = `
  uniform sampler2D dayMap;
  uniform sampler2D nightMap;
  uniform vec3 sun;
  varying vec2 mapUv;
  varying vec3 worldNormal;
  varying vec3 worldPosition;
  void main() {
    vec3 normal = normalize(worldNormal);
    vec3 view = normalize(cameraPosition - worldPosition);
    float sunlight = dot(normal, sun);
    float day = smoothstep(-0.15, 0.36, sunlight);
    float edge = pow(1.0 - max(0.0, dot(normal, view)), 3.15);
    vec3 land = texture2D(dayMap, mapUv).rgb;
    vec3 city = texture2D(nightMap, mapUv).rgb;
    float water = smoothstep(0.012, 0.075, land.b - max(land.r, land.g));
    float lights = max(0.0, max(city.r, city.g) - city.b * 0.49 - 0.018);
    vec3 ground = land * vec3(0.73, 0.89, 0.99);
    vec3 ocean = land * vec3(0.22, 0.36, 0.57) + vec3(0.002, 0.006, 0.018);
    vec3 color = mix(ground, ocean, water) * mix(0.16, 1.02, day);
    color += vec3(1.0, 0.67, 0.31) * pow(lights, 0.77) * mix(3.8, 0.19, day);
    float dusk = exp(-13.0 * abs(sunlight - 0.035));
    color += vec3(0.016, 0.052, 0.12) * (0.12 + edge * (1.05 + day));
    color += vec3(0.058, 0.033, 0.018) * dusk * edge;
    gl_FragColor = vec4(color, 1.0);
    #include <colorspace_fragment>
  }
`;

const atmosphereFragment = `
  uniform vec3 sun;
  varying vec3 worldNormal;
  varying vec3 worldPosition;
  void main() {
    vec3 view = normalize(cameraPosition - worldPosition);
    vec3 normal = normalize(worldNormal);
    float rim = pow(1.0 - abs(dot(normal, view)), 4.2);
    float illuminated = smoothstep(-0.52, 0.46, dot(normal, sun));
    gl_FragColor = vec4(0.065, 0.31, 0.9, rim * mix(0.1, 0.60, illuminated));
    #include <colorspace_fragment>
  }
`;

const cloudFragment = `
  uniform sampler2D cloudMap;
  uniform vec3 sun;
  uniform float drift;
  varying vec2 mapUv;
  varying vec3 worldNormal;
  varying vec3 worldPosition;
  void main() {
    vec3 normal = normalize(worldNormal);
    vec3 view = normalize(cameraPosition - worldPosition);
    float density = texture2D(cloudMap, vec2(fract(mapUv.x + drift), mapUv.y)).r;
    float sunlight = smoothstep(-0.39, 0.68, dot(normal, sun));
    float coverage = smoothstep(0.17, 0.93, density);
    float facing = smoothstep(0.0, 0.38, dot(normal, view));
    gl_FragColor = vec4(mix(vec3(0.16, 0.23, 0.37), vec3(0.68, 0.77, 0.87), sunlight), coverage * facing * mix(0.23, 0.62, sunlight));
    #include <colorspace_fragment>
  }
`;

function makeRoutes() {
  const group = new Group();
  const material = new LineBasicMaterial({ color: 0xf5b51b, transparent: true, opacity: 0.68 });
  const departure = worldPoint(origin.lat, origin.lon);
  // These end points illustrate the route layer and carry no business data.
  const examples = [[49, -12], [24, 83], [-8, 15]] as const;

  const pulseGeometry = new SphereGeometry(0.0105, 10, 6);
  const pulseMaterial = new MeshBasicMaterial({ color: 0xffdf92 });
  const trailMaterial = new MeshBasicMaterial({ color: 0xf5b51b, transparent: true, opacity: 0.43, depthWrite: false, blending: AdditiveBlending });
  const lines = examples.map(([lat, lon], index) => {
    const arrival = worldPoint(lat, lon);
    const sideways = departure.clone().cross(arrival).normalize();
    const points = Array.from({ length: 13 }, (_, step) => {
      const progress = step / 12;
      const arch = Math.sin(Math.PI * progress);
      const altitude = arch * (0.15 + index * 0.055);
      return departure.clone().lerp(arrival, progress)
        .addScaledVector(sideways, arch * (index === 1 ? -0.12 : 0.12))
        .normalize().multiplyScalar(1.006 + altitude);
    });
    const curve = new CatmullRomCurve3(points);
    const geometry = new BufferGeometry().setFromPoints(curve.getPoints(80));
    const pulse = new Mesh(pulseGeometry, pulseMaterial);
    const trail = new Mesh(pulseGeometry, trailMaterial);
    trail.scale.setScalar(0.7);
    group.add(new Line(geometry, material), pulse, trail);
    return { geometry, curve, pulse, trail };
  });

  const markerGeometry = new SphereGeometry(0.018, 12, 8);
  const markerMaterial = new MeshBasicMaterial({ color: 0xffcb5d });
  const marker = new Mesh(markerGeometry, markerMaterial);
  marker.position.copy(departure).multiplyScalar(1.008);
  group.add(marker);

  return {
    group,
    draw(time: number, reducedMotion: boolean) {
      lines.forEach(({ geometry, curve, pulse, trail }, index) => {
        const progress = reducedMotion ? 1 : Math.min(1, Math.max(0, (time - index * 195) / 1150));
        geometry.setDrawRange(0, Math.floor(81 * progress));
        pulse.visible = !reducedMotion && progress >= 1;
        const wave = ((time + index * 600) % 3700) / 3700;
        trail.visible = pulse.visible && wave > 0.04;
        if (pulse.visible) curve.getPoint(wave, pulse.position);
        if (trail.visible) curve.getPoint(wave - 0.038, trail.position);
      });
    },
    dispose() {
      lines.forEach(({ geometry }) => geometry.dispose());
      pulseGeometry.dispose();
      pulseMaterial.dispose();
      trailMaterial.dispose();
      material.dispose();
      markerGeometry.dispose();
      markerMaterial.dispose();
    },
  };
}

export async function createGlobe(canvas: HTMLCanvasElement, onLost: () => void): Promise<GlobeController> {
  const context = canvas.getContext('webgl2', { alpha: true, antialias: true });
  if (!context) throw new Error('WebGL2 is unavailable');
  const renderer = new WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  const loader = new TextureLoader();
  const textures = await Promise.allSettled([
    loader.loadAsync(publicPath('/media/globe/earth-day.webp')),
    loader.loadAsync(publicPath('/media/globe/earth-night.webp')),
    loader.loadAsync(publicPath('/media/globe/earth-clouds.webp')),
  ]);
  if (textures[0].status !== 'fulfilled' || textures[1].status !== 'fulfilled' || textures[2].status !== 'fulfilled' || context.isContextLost()) {
    textures.forEach((texture) => { if (texture.status === 'fulfilled') texture.value.dispose(); });
    renderer.dispose();
    if (!context.isContextLost()) renderer.forceContextLoss();
    throw new Error('Globe textures are unavailable');
  }
  const day = textures[0].value;
  const night = textures[1].value;
  const cloudMap = textures[2].value;
  day.colorSpace = SRGBColorSpace;
  night.colorSpace = SRGBColorSpace;

  const scene = new Scene();
  const camera = new PerspectiveCamera(38, 1, 0.1, 15);
  const geometry = new SphereGeometry(1, 80, 56);
  const sun = { value: worldPoint(13, -73) };
  const earthMaterial = new ShaderMaterial({
    uniforms: { dayMap: { value: day }, nightMap: { value: night }, sun },
    vertexShader: sphereVertex,
    fragmentShader: earthFragment,
  });
  scene.add(new Mesh(geometry, earthMaterial));

  const cloudMaterial = new ShaderMaterial({
    uniforms: { cloudMap: { value: cloudMap }, sun, drift: { value: 0 } },
    vertexShader: sphereVertex,
    fragmentShader: cloudFragment,
    transparent: true,
    depthWrite: false,
  });
  const clouds = new Mesh(geometry, cloudMaterial);
  clouds.scale.setScalar(1.006);
  clouds.renderOrder = 1;
  scene.add(clouds);
  const atmosphere = new ShaderMaterial({
    uniforms: { sun },
    vertexShader: sphereVertex,
    fragmentShader: atmosphereFragment,
    side: BackSide,
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
  });
  const rim = new Mesh(geometry, atmosphere);
  rim.scale.setScalar(1.027);
  rim.renderOrder = 2;
  scene.add(rim);
  const routes = makeRoutes();
  scene.add(routes.group);

  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const deviceMemory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
  const constrained = (deviceMemory !== undefined && deviceMemory <= 4) || navigator.hardwareConcurrency <= 4;
  const target = { ...origin, distance: defaultDistance, dolly: 0 };
  const view = { ...target };
  let frame = 0;
  let lastPaint = 0;
  let lastFrame = 0;
  let nextPaint = 0;
  let frameInterval = 1000 / 60;
  let slowFor = 0;
  let stableFor = 0;
  let quality = constrained ? 1 : 0;
  let bufferWidth = 0;
  let bufferHeight = 0;
  let bufferRatio = 0;
  let cloudTime = 0;
  let routeTime = 0;
  let visible = false;
  let stopped = false;
  let pointer: { id: number; x: number; y: number } | undefined;

  function requestRender() {
    if (visible && !stopped && !frame) frame = requestAnimationFrame(render);
  }

  function render(now: number) {
    frame = 0;
    const reduced = motion.matches;
    if (!reduced && lastFrame) {
      const interval = Math.min(now - lastFrame, 100);
      frameInterval += (interval - frameInterval) * 0.08;
      slowFor = frameInterval > 22 ? slowFor + interval : 0;
      stableFor = frameInterval < 18.5 ? stableFor + interval : 0;
      if (slowFor > 1300 && quality < 2) {
        quality += 1;
        slowFor = 0;
        resize();
      } else if (stableFor > 8000 && quality > Number(constrained)) {
        quality -= 1;
        stableFor = 0;
        resize();
      }
    }
    lastFrame = now;
    if (!reduced && now + 1 < nextPaint) { requestRender(); return; }
    const cadence = quality === 2 || constrained ? 1000 / 30 : 1000 / 60;
    nextPaint = Math.max(nextPaint + cadence, now + cadence - 2);
    const elapsed = lastPaint ? Math.min(now - lastPaint, 85) : 0;
    lastPaint = now;
    const factor = reduced ? 1 : 1 - Math.pow(0.7, (elapsed || cadence) / (1000 / 30));
    view.lat += (target.lat - view.lat) * factor;
    view.lon += (target.lon - view.lon) * factor;
    view.distance += (target.distance - view.distance) * factor;
    view.dolly += (target.dolly - view.dolly) * factor;
    camera.position.copy(worldPoint(view.lat, view.lon, Math.max(2.35, view.distance + view.dolly)));
    camera.lookAt(0, 0, 0);
    if (!reduced) { cloudTime += elapsed; routeTime += elapsed; }
    cloudMaterial.uniforms.drift.value = (cloudTime * 0.0000021) % 1;
    routes.draw(routeTime, reduced);
    renderer.render(scene, camera);
    if (!reduced) requestRender();
  }

  function resize() {
    const { clientWidth: width, clientHeight: height } = canvas;
    if (!width || !height) return;
    const pixelBudget = [1_150_000, 800_000, 520_000][quality];
    const ratio = Math.min(window.devicePixelRatio || 1, 1.5, Math.sqrt(pixelBudget / (width * height)));
    if (width === bufferWidth && height === bufferHeight && ratio === bufferRatio) return;
    if (width !== bufferWidth || height !== bufferHeight) {
      camera.aspect = width / height;
      camera.fov = camera.aspect < 1 ? 40 / camera.aspect : 36;
      camera.updateProjectionMatrix();
    }
    bufferWidth = width;
    bufferHeight = height;
    bufferRatio = ratio;
    renderer.setDrawingBufferSize(width, height, ratio);
    requestRender();
  }

  function zoom(change: number) {
    target.distance = Math.max(2.45, Math.min(5, target.distance + change));
    requestRender();
  }

  function rotate(change: number) {
    target.lon += change;
    requestRender();
  }

  function pointerDown(event: PointerEvent) {
    if (!event.isPrimary || event.button !== 0) return;
    pointer = { id: event.pointerId, x: event.clientX, y: event.clientY };
    canvas.setPointerCapture(event.pointerId);
  }

  function pointerMove(event: PointerEvent) {
    if (!pointer || event.pointerId !== pointer.id) return;
    target.lat = Math.max(-76, Math.min(76, target.lat + (event.clientY - pointer.y) * 0.32));
    rotate((pointer.x - event.clientX) * 0.37);
    pointer.x = event.clientX;
    pointer.y = event.clientY;
  }

  function pointerEnd(event: PointerEvent) {
    if (pointer?.id === event.pointerId) pointer = undefined;
  }

  function wheel(event: WheelEvent) {
    if (!event.shiftKey) return;
    event.preventDefault();
    const delta = event.deltaY || event.deltaX;
    zoom(Math.sign(delta) * 0.20);
  }

  function contextLost(event: Event) {
    event.preventDefault();
    stopped = true;
    cancelAnimationFrame(frame);
    onLost();
  }

  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  canvas.addEventListener('pointerdown', pointerDown);
  canvas.addEventListener('pointermove', pointerMove);
  canvas.addEventListener('lostpointercapture', pointerEnd);
  canvas.addEventListener('wheel', wheel, { passive: false });
  canvas.addEventListener('webglcontextlost', contextLost);
  motion.addEventListener('change', requestRender);
  scene.background = null;
  renderer.setClearColor(new Color(0x060d1c), 0);
  resize();

  return {
    setVisible(value) {
      visible = value;
      if (value) requestRender();
      else {
        cancelAnimationFrame(frame);
        frame = 0;
        lastPaint = 0;
        lastFrame = 0;
        nextPaint = 0;
        slowFor = 0;
        stableFor = 0;
      }
    },
    setRoutes(value) {
      routes.group.visible = value;
      if (value) routeTime = 0;
      requestRender();
    },
    setDolly(distance) {
      target.dolly = distance;
      requestRender();
    },
    rotate,
    zoom,
    reset() {
      Object.assign(target, origin, { distance: defaultDistance });
      requestRender();
    },
    dispose() {
      stopped = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      canvas.removeEventListener('pointerdown', pointerDown);
      canvas.removeEventListener('pointermove', pointerMove);
      canvas.removeEventListener('lostpointercapture', pointerEnd);
      canvas.removeEventListener('wheel', wheel);
      canvas.removeEventListener('webglcontextlost', contextLost);
      motion.removeEventListener('change', requestRender);
      routes.dispose();
      geometry.dispose();
      earthMaterial.dispose();
      cloudMaterial.dispose();
      atmosphere.dispose();
      day.dispose();
      night.dispose();
      cloudMap.dispose();
      renderer.dispose();
      if (!context.isContextLost()) renderer.forceContextLoss();
    },
  };
}
