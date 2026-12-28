import {
  AdditiveBlending, BackSide, BufferGeometry, CatmullRomCurve3, Color, Group, Line, LineBasicMaterial,
  Mesh, MeshBasicMaterial, PerspectiveCamera, Scene, ShaderMaterial, SphereGeometry,
  SRGBColorSpace, TextureLoader, Vector3, WebGLRenderer,
} from 'three';

export type GlobeController = {
  setVisible: (visible: boolean) => void;
  setRoutes: (visible: boolean) => void;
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
    float day = smoothstep(-0.32, 0.60, sunlight);
    float edge = pow(1.0 - max(0.0, dot(normal, view)), 3.6);
    vec3 land = texture2D(dayMap, mapUv).rgb;
    vec3 city = texture2D(nightMap, mapUv).rgb;
    vec3 color = land * vec3(0.62, 0.88, 1.10) * mix(0.20, 1.04, day);
    color += city * mix(1.28, 0.13, day);
    color += vec3(0.012, 0.045, 0.105) * (0.65 + edge * 1.8);
    gl_FragColor = vec4(color, 1.0);
    #include <colorspace_fragment>
  }
`;

const atmosphereFragment = `
  varying vec3 worldNormal;
  varying vec3 worldPosition;
  void main() {
    vec3 view = normalize(cameraPosition - worldPosition);
    float rim = pow(1.0 - abs(dot(normalize(worldNormal), view)), 4.7);
    gl_FragColor = vec4(0.19, 0.49, 0.95, rim * 0.64);
    #include <colorspace_fragment>
  }
`;

function makeRoutes() {
  const group = new Group();
  const material = new LineBasicMaterial({ color: 0xf5b51b, transparent: true, opacity: 0.68 });
  const departure = worldPoint(origin.lat, origin.lon);
  // These end points illustrate the route layer and carry no business data.
  const examples = [[49, -12], [24, 83], [-8, 15]] as const;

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
    const geometry = new BufferGeometry().setFromPoints(new CatmullRomCurve3(points).getPoints(80));
    group.add(new Line(geometry, material));
    return geometry;
  });

  const markerGeometry = new SphereGeometry(0.018, 12, 8);
  const markerMaterial = new MeshBasicMaterial({ color: 0xffcb5d });
  const marker = new Mesh(markerGeometry, markerMaterial);
  marker.position.copy(departure).multiplyScalar(1.008);
  group.add(marker);

  return {
    group,
    draw(time: number, reducedMotion: boolean) {
      lines.forEach((line, index) => {
        const progress = reducedMotion ? 1 : Math.min(1, Math.max(0, (time - index * 195) / 1150));
        line.setDrawRange(0, Math.floor(81 * progress));
      });
    },
    dispose() {
      lines.forEach((geometry) => geometry.dispose());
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
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));
  const loader = new TextureLoader();
  const textures = await Promise.allSettled([
    loader.loadAsync('/media/globe/earth-day.webp'),
    loader.loadAsync('/media/globe/earth-night.webp'),
  ]);
  if (textures[0].status !== 'fulfilled' || textures[1].status !== 'fulfilled' || context.isContextLost()) {
    textures.forEach((texture) => { if (texture.status === 'fulfilled') texture.value.dispose(); });
    renderer.dispose();
    throw new Error('Globe textures are unavailable');
  }
  const day = textures[0].value;
  const night = textures[1].value;
  day.colorSpace = SRGBColorSpace;
  night.colorSpace = SRGBColorSpace;

  const scene = new Scene();
  const camera = new PerspectiveCamera(38, 1, 0.1, 15);
  const geometry = new SphereGeometry(1, 80, 56);
  const earthMaterial = new ShaderMaterial({
    uniforms: { dayMap: { value: day }, nightMap: { value: night }, sun: { value: worldPoint(12, -35) } },
    vertexShader: sphereVertex,
    fragmentShader: earthFragment,
  });
  scene.add(new Mesh(geometry, earthMaterial));

  const atmosphere = new ShaderMaterial({
    vertexShader: sphereVertex,
    fragmentShader: atmosphereFragment,
    side: BackSide,
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
  });
  const rim = new Mesh(geometry, atmosphere);
  rim.scale.setScalar(1.046);
  scene.add(rim);
  const routes = makeRoutes();
  scene.add(routes.group);

  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const target = { ...origin, distance: defaultDistance };
  const view = { ...target };
  let frame = 0;
  let start = 0;
  let visible = false;
  let stopped = false;
  let pointer: { id: number; x: number; y: number } | undefined;

  function requestRender() {
    if (visible && !stopped && !frame) frame = requestAnimationFrame(render);
  }

  function render(now: number) {
    frame = 0;
    if (!start) start = now;
    const factor = motion.matches ? 1 : 0.19;
    view.lat += (target.lat - view.lat) * factor;
    view.lon += (target.lon - view.lon) * factor;
    view.distance += (target.distance - view.distance) * factor;
    camera.position.copy(worldPoint(view.lat, view.lon, view.distance));
    camera.lookAt(0, 0, 0);
    routes.draw(now - start, motion.matches);
    renderer.render(scene, camera);
    const changing = Math.abs(target.lat - view.lat) + Math.abs(target.lon - view.lon) + Math.abs(target.distance - view.distance);
    if (changing > 0.005 || (!motion.matches && routes.group.visible && now - start < 1550)) requestRender();
  }

  function resize() {
    const { clientWidth: width, clientHeight: height } = canvas;
    if (!width || !height) return;
    camera.aspect = width / height;
    camera.fov = camera.aspect < 1 ? 42 / camera.aspect : 38;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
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
      }
    },
    setRoutes(value) {
      routes.group.visible = value;
      if (value) start = 0;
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
      atmosphere.dispose();
      day.dispose();
      night.dispose();
      renderer.dispose();
    },
  };
}
