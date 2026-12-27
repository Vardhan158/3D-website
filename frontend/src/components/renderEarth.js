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

  // A sprite keeps the pin upright while its tip follows the rotating surface.
  const pin = document.createElement("canvas");
  pin.width = pin.height = 64;
  const ctx = pin.getContext("2d");
  ctx.beginPath();
  ctx.moveTo(32, 61);
  ctx.bezierCurveTo(-40, -16, 104, -16, 32, 61);
  ctx.fillStyle = "white";
  ctx.fill();
  ctx.strokeStyle = "#092957";
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(32, 24, 8, 0, 2 * Math.PI);
  ctx.fillStyle = "#092957";
  ctx.fill();
  const pinMap = new THREE.CanvasTexture(pin);
  pinMap.colorSpace = THREE.SRGBColorSpace;
  const white = new THREE.SpriteMaterial({ map: pinMap, depthWrite: false, depthTest: false });
  const green = white.clone();
  green.color.setHex(0xacdf67);
  const halo = new THREE.MeshBasicMaterial({ color: 0xacdf67, transparent: true, opacity: 0.36, depthWrite: false });
  const glowGeometry = new THREE.SphereGeometry(1, 12, 8);
  const markers = locations.map(([longitude, latitude], index) => {
    const marker = new THREE.Sprite(index === 0 ? green : white);
    marker.center.set(0.5, 0);
    marker.renderOrder = 4;
    marker.position.setFromSphericalCoords(1, THREE.MathUtils.degToRad(90 - latitude),
      THREE.MathUtils.degToRad(90 + longitude));
    marker.scale.setScalar(index === 0 ? 0.135 : 0.1);
    earth.add(marker);
    const glow = new THREE.Mesh(glowGeometry, halo);
    glow.renderOrder = 3;
    glow.scale.setScalar(0.36);
    marker.add(glow);
    return marker;
  });

  // Cull by the pin's anchor, so the globe never clips part of a visible icon.
  const anchor = new THREE.Vector3();
  function updateMarkers() {
    for (const marker of markers) {
      marker.visible = anchor.copy(marker.position).applyQuaternion(earth.quaternion).z >= 0;
    }
  }
  updateMarkers();

  function draw() {
    if (loaded && !disposed) renderer.render(scene, camera);
  }
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  let frame;
  let visible = false;
  function pulse(time) {
    const brightness = (1 + Math.cos(time * Math.PI / 900)) / 2;
    highlight.material.opacity = 0.3 + 0.7 * brightness;
    white.opacity = green.opacity = 0.8 + 0.2 * brightness;
    halo.opacity = 0.7 * brightness;
    draw();
    frame = requestAnimationFrame(pulse);
  }
  function updatePulse() {
    cancelAnimationFrame(frame);
    if (visible && !motion.matches) {
      frame = requestAnimationFrame(pulse);
    } else {
      highlight.material.opacity = 1;
      white.opacity = green.opacity = 1;
      halo.opacity = 0.36;
      draw();
    }
  }
  const visibility = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    updatePulse();
  });
  visibility.observe(canvas);
  motion.addEventListener("change", updatePulse);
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
      updateMarkers();
      draw();
    },
    dispose() {
      disposed = true;
      visibility.disconnect();
      motion.removeEventListener("change", updatePulse);
      cancelAnimationFrame(frame);
      resize.disconnect();
      for (const resource of [surface, ocean, clouds, ground, vapor, air, white, green, halo, sphere, pinMap, glowGeometry]) {
        resource.dispose();
      }
      highlight.material.map.dispose();
      highlight.material.dispose();
      highlight.geometry.dispose();
      renderer.dispose();
    },
  };
}

