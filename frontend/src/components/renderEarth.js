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
  ctx.fillStyle = "#ffad32";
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
  // Leave room above the pole for the tallest pin (0.135 * 61 / 64).
  const extent = 1.15;
  const camera = new THREE.OrthographicCamera(-extent, extent, extent, -extent, 0.1, 10);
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
  const tipY = 61;
  function createPin(baseColor) {
    const pin = document.createElement("canvas");
    // Paint the base and tip at the same pixel so they rotate as one sprite.
    pin.width = 64;
    pin.height = 80;
    const ctx = pin.getContext("2d");
    ctx.beginPath();
    ctx.arc(32, tipY, 15, 0, 2 * Math.PI);
    ctx.fillStyle = baseColor;
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(32, tipY);
    ctx.bezierCurveTo(-40, -16, 104, -16, 32, tipY);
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
    return new THREE.SpriteMaterial({ map: pinMap, depthWrite: false, depthTest: false });
  }
  const white = createPin("rgba(172, 223, 103, 0.8)");
  const bengaluru = createPin("#ffad32");
  const markers = locations.map(([longitude, latitude], index) => {
    const marker = new THREE.Sprite(index === 0 ? bengaluru : white);
    marker.center.set(0.5, 1 - tipY / marker.material.map.image.height);
    marker.renderOrder = index === 0 ? 5 : 4;
    marker.position.setFromSphericalCoords(1, THREE.MathUtils.degToRad(90 - latitude),
      THREE.MathUtils.degToRad(90 + longitude));
    earth.add(marker);
    return marker;
  });

  // Keep every sprite upright. Fit nearby icons to their projected spacing
  // using the painted bounds of the pin and its base, with a small gutter.
  function updateMarkers() {
    const visible = [];
    for (const marker of markers) {
      const tip = marker.position.clone().applyQuaternion(earth.quaternion);
      marker.visible = tip.z >= 0;
      if (marker.visible) visible.push({ marker, tip });
    }
    for (const { marker, tip } of visible) {
      let width = marker === markers[0] ? 0.135 : 0.1;
      for (const other of visible) {
        if (marker === other.marker) continue;
        const fit = Math.max(
          Math.abs(tip.x - other.tip.x) / 0.8,
          Math.abs(tip.y - other.tip.y) / 1.3,
        );
        width = Math.min(width, Math.max(0.045, fit));
      }
      marker.scale.set(width, width * marker.material.map.image.height / marker.material.map.image.width, 1);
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
    white.opacity = bengaluru.opacity = 0.8 + 0.2 * brightness;
    draw();
    frame = requestAnimationFrame(pulse);
  }
  function updatePulse() {
    cancelAnimationFrame(frame);
    if (visible && !motion.matches) {
      frame = requestAnimationFrame(pulse);
    } else {
      white.opacity = bengaluru.opacity = 1;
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
      for (const resource of [surface, ocean, clouds, ground, vapor, air, white, bengaluru, sphere, white.map, bengaluru.map]) {
        resource.dispose();
      }
      highlight.material.map.dispose();
      highlight.material.dispose();
      highlight.geometry.dispose();
      renderer.dispose();
    },
  };
}

