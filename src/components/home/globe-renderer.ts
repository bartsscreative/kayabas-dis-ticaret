import { publicPath } from '@/config/public-path';
import {
  BufferGeometry, Color, Group, Line, LineBasicMaterial,
  Mesh, MeshBasicMaterial, PerspectiveCamera, Scene, ShaderMaterial, SphereGeometry,
  SRGBColorSpace, TextureLoader, Vector3, WebGLRenderer,
} from 'three';

export type GlobeController = {
  setVisible: (visible: boolean) => void;
  setMarker: (visible: boolean) => void;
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
  varying vec2 mapUv;
  varying vec3 worldNormal;
  varying vec3 worldPosition;
  void main() {
    vec3 sampleColor = texture2D(dayMap, mapUv).rgb;
    float water = smoothstep(0.0012, 0.0053, sampleColor.b - max(sampleColor.r, sampleColor.g));
    float lightness = dot(sampleColor, vec3(0.2126, 0.7152, 0.0722));
    vec3 land = mix(vec3(0.30, 0.32, 0.34), vec3(0.58, 0.59, 0.59), smoothstep(0.04, 0.65, lightness));
    vec3 surface = mix(land, vec3(0.91, 0.89, 0.84), water);
    vec3 view = normalize(cameraPosition - worldPosition);
    vec3 normal = normalize(worldNormal);
    float facing = max(dot(normal, view), 0.0);
    float daylight = max(dot(normal, normalize(vec3(0.30, 0.86, 0.41))), 0.0);
    float rim = pow(1.0 - facing, 4.0);
    vec3 litSurface = surface * (0.62 + 0.24 * facing + 0.17 * daylight);
    gl_FragColor = vec4(mix(litSurface, vec3(0.83, 0.79, 0.73), rim * 0.20), 1.0);
    #include <colorspace_fragment>
  }
`;

function makeGrid() {
  const grid = new Group();
  const material = new LineBasicMaterial({ color: 0x292c30, transparent: true, opacity: 0.29 });
  const geometries: BufferGeometry[] = [];
  const add = (points: Vector3[]) => {
    const geometry = new BufferGeometry().setFromPoints(points);
    geometries.push(geometry);
    grid.add(new Line(geometry, material));
  };

  for (let latitude = -60; latitude <= 60; latitude += 30) {
    add(Array.from({ length: 145 }, (_, index) => worldPoint(latitude, -180 + index * 2.5, 1.002)));
  }
  for (let longitude = -180; longitude < 180; longitude += 30) {
    add(Array.from({ length: 73 }, (_, index) => worldPoint(-90 + index * 2.5, longitude, 1.002)));
  }

  return { grid, dispose() { geometries.forEach((geometry) => geometry.dispose()); material.dispose(); } };
}

export async function createGlobe(canvas: HTMLCanvasElement, onLost: () => void): Promise<GlobeController> {
  const context = canvas.getContext('webgl2', { alpha: true, antialias: true });
  if (!context) throw new Error('WebGL2 is unavailable');
  const renderer = new WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  const day = await new TextureLoader().loadAsync(publicPath('/media/globe/earth-day.webp')).catch((error) => {
    renderer.dispose();
    renderer.forceContextLoss();
    throw error;
  });
  if (context.isContextLost()) {
    day.dispose();
    renderer.dispose();
    throw new Error('The globe context was lost during loading');
  }
  day.colorSpace = SRGBColorSpace;

  const scene = new Scene();
  const camera = new PerspectiveCamera(36, 1, 0.1, 15);
  const geometry = new SphereGeometry(1, 80, 56);
  const earthMaterial = new ShaderMaterial({
    uniforms: { dayMap: { value: day } },
    vertexShader: sphereVertex,
    fragmentShader: earthFragment,
  });
  scene.add(new Mesh(geometry, earthMaterial));

  const grid = makeGrid();
  scene.add(grid.grid);
  const markerGeometry = new SphereGeometry(0.027, 16, 10);
  const markerMaterial = new MeshBasicMaterial({ color: 0x9e382c });
  const marker = new Mesh(markerGeometry, markerMaterial);
  marker.position.copy(worldPoint(origin.lat, origin.lon, 1.007));
  scene.add(marker);

  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const deviceMemory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
  const constrained = (deviceMemory !== undefined && deviceMemory <= 4) || navigator.hardwareConcurrency <= 4;
  const target = { ...origin, distance: defaultDistance };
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
    camera.position.copy(worldPoint(view.lat, view.lon, view.distance));
    camera.lookAt(0, 0, 0);
    renderer.render(scene, camera);
    const moving = Math.abs(view.lat - target.lat) + Math.abs(view.lon - target.lon) + Math.abs(view.distance - target.distance);
    if (!reduced && moving > 0.002) requestRender();
  }

  function resize() {
    const { clientWidth: width, clientHeight: height } = canvas;
    if (!width || !height) return;
    const pixelBudget = [1_150_000, 800_000, 520_000][quality];
    const ratio = Math.min(window.devicePixelRatio || 1, 1.5, Math.sqrt(pixelBudget / (width * height)));
    if (width === bufferWidth && height === bufferHeight && ratio === bufferRatio) return;
    if (width !== bufferWidth || height !== bufferHeight) {
      camera.aspect = width / height;
      camera.fov = 2 * Math.atan(Math.tan(18 * degrees) / Math.min(1, camera.aspect)) / degrees;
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
  renderer.setClearColor(new Color(0x292c30), 0);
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
    setMarker(value) {
      marker.visible = value;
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
      grid.dispose();
      markerGeometry.dispose();
      markerMaterial.dispose();
      geometry.dispose();
      earthMaterial.dispose();
      day.dispose();
      renderer.dispose();
      if (!context.isContextLost()) renderer.forceContextLoss();
    },
  };
}
