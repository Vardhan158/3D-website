import * as THREE from "three";
import { geoPath } from "d3-geo";

// Match a small equirectangular texture to the same longitude/latitude patch on Earth.
function indiaOverlay(india) {
  const west = 64, north = 40, span = 36;
  const tile = document.createElement("canvas");
  tile.width = tile.height = 512;
  const ctx = tile.getContext("2d");
  const scale = tile.width / span;
  ctx.setTransform(scale, 0, 0, -scale, -west * scale, north * scale);
  ctx.beginPath();
  geoPath(null, ctx)(india);
  ctx.fillStyle = "rgba(255, 165, 30, 0.78)";
  ctx.fill();
  ctx.strokeStyle = "#fff2b9";
  ctx.lineWidth = 0.46;
  ctx.lineJoin = "round";
  ctx.shadowBlur = 14;
  ctx.shadowColor = "#ffad32";
  ctx.stroke();

  const map = new THREE.CanvasTexture(tile);
  map.colorSpace = THREE.SRGBColorSpace;
  const rad = THREE.MathUtils.degToRad;
  const geometry = new THREE.SphereGeometry(
    1.009, 48, 48, rad(180 + west), rad(span), rad(90 - north), rad(span),
  );
  const material = new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false });
  const overlay = new THREE.Mesh(geometry, material);
  overlay.renderOrder = 1;
  // Test the painted boundary, excluding transparent parts of the texture.
  overlay.containsPoint = ({ x, y }) =>
    ctx.isPointInPath(x * tile.width, (1 - y) * tile.height);
  return overlay;
}

// Equirectangular maps from https://github.com/mrdoob/three.js/tree/dev/examples/textures/planets
export function renderEarth(canvas, locations, india, ready) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1.08, 1.08, 1.08, -1.08, 0.1, 10);
  camera.position.z = 4;
  const earth = new THREE.Group();
  scene.add(earth);
  earth.rotation.set(THREE.MathUtils.degToRad(20), -THREE.MathUtils.degToRad(170), 0);
  const highlight = indiaOverlay(india);
  earth.add(highlight);

  const loader = new THREE.TextureLoader();
  let disposed = false;
  let loaded = false;
  const surface = loader.load("/images/earth_atmos_2048.jpg", () => {
    if (disposed) return;
    loaded = true;
    draw();
    ready();
  });
  surface.colorSpace = THREE.SRGBColorSpace;
  const ocean = loader.load("/images/earth_specular_2048.jpg", draw);
  const clouds = loader.load("/images/earth_clouds_1024.png", draw);
  clouds.colorSpace = THREE.SRGBColorSpace;
  const sphere = new THREE.SphereGeometry(1, 96, 64);
  const ground = new THREE.MeshPhongMaterial({
    map: surface, specularMap: ocean, specular: 0x567896, shininess: 24,
  });
  earth.add(new THREE.Mesh(sphere, ground));
  const vapor = new THREE.MeshLambertMaterial({
    map: clouds, transparent: true, opacity: 0.64, depthWrite: false,
  });
  const sky = new THREE.Mesh(sphere, vapor);
  sky.scale.setScalar(1.006);
  earth.add(sky);
  const sun = new THREE.DirectionalLight(0xfff6e5, 2.85);
  sun.position.set(-3, 3, 4);
  scene.add(sun, new THREE.AmbientLight(0xabcfff, 1.25));

  const air = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `
      varying float rim;
      void main() {
        rim = pow(1.0 - max(0.0, (normalMatrix * normal).z), 3.5);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,
    fragmentShader: `
      varying float rim;
      void main() { gl_FragColor = vec4(0.26, 0.68, 1.0, rim); }`,
  });
  const atmosphere = new THREE.Mesh(sphere, air);
  atmosphere.scale.setScalar(1.009);
  atmosphere.renderOrder = 2;
  earth.add(atmosphere);

  const pin = new THREE.SphereGeometry(1, 16, 12);
  const white = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const green = new THREE.MeshBasicMaterial({ color: 0xacdf67 });
  const halo = new THREE.MeshBasicMaterial({ color: 0xacdf67, transparent: true, opacity: 0.36 });
  locations.forEach(([longitude, latitude], index) => {
    const marker = new THREE.Mesh(pin, index === 0 ? green : white);
    marker.position.setFromSphericalCoords(1.012, THREE.MathUtils.degToRad(90 - latitude),
      THREE.MathUtils.degToRad(90 + longitude));
    marker.scale.setScalar(index === 0 ? 0.026 : 0.015);
    earth.add(marker);
    if (index === 0) {
      const glow = new THREE.Mesh(pin, halo);
      glow.renderOrder = 3;
      glow.scale.setScalar(2.1);
      marker.add(glow);
    }
  });

  function draw() {
    if (loaded && !disposed) renderer.render(scene, camera);
  }
  const resize = new ResizeObserver(() => {
    const size = Math.min(1080, Math.round(canvas.clientWidth * devicePixelRatio));
    if (size) renderer.setSize(size, size, false);
    draw();
  });
  resize.observe(canvas);
  const ray = new THREE.Raycaster();
  return {
    hitsIndia(clientX, clientY) {
      const rect = canvas.getBoundingClientRect();
      ray.setFromCamera({
        x: 2 * (clientX - rect.left) / rect.width - 1,
        y: 1 - 2 * (clientY - rect.top) / rect.height,
      }, camera);
      const [hit] = ray.intersectObject(highlight, false);
      return Boolean(hit && highlight.containsPoint(hit.uv));
    },
    rotate(dx, dy) {
      earth.rotation.y += dx;
      earth.rotation.x = THREE.MathUtils.clamp(earth.rotation.x + dy, -Math.PI / 2, Math.PI / 2);
      draw();
    },
    dispose() {
      disposed = true;
      resize.disconnect();
      for (const resource of [surface, ocean, clouds, ground, vapor, air, white, green, halo, sphere, pin]) {
        resource.dispose();
      }
      highlight.material.map.dispose();
      highlight.material.dispose();
      highlight.geometry.dispose();
      renderer.dispose();
    },
  };
}

