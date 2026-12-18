import * as THREE from "three";
import { geoPath } from "d3-geo";

// Mapzen Terrarium zoom 5, columns 22?24 and rows 12?15.
// Height samples are square-root scaled to preserve lowland detail.
function reliefTexture(projection, states, country, redraw) {
  const canvas = document.createElement("canvas");
  canvas.width = 1440;
  canvas.height = 1200;
  const ctx = canvas.getContext("2d");
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const path = geoPath(projection, ctx);
  function borders() {
    ctx.setTransform(4, 0, 0, 4, 0, 0);
    ctx.lineJoin = "round";
    ctx.beginPath();
    path(states);
    ctx.lineWidth = 1.45;
    ctx.strokeStyle = "#14352eaa";
    ctx.stroke();
    ctx.lineWidth = 0.78;
    ctx.strokeStyle = "#fff9dc";
    ctx.stroke();
    ctx.beginPath();
    path(country);
    ctx.strokeStyle = "#ffde88";
    ctx.lineWidth = 1.25;
    ctx.stroke();
    texture.needsUpdate = true;
  }
  ctx.fillStyle = "#638756";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  borders();
  const elevation = new Image();
  elevation.onload = () => {
    const [left, bottom] = projection([67.5, 0]);
    const size = projection.scale() * Math.PI / 16;
    ctx.drawImage(elevation, left, bottom - 4 * size, 3 * size, 4 * size);
    const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = pixels.data;
    const ramp = ["#30734e", "#609454", "#98aa62", "#c5b57e", "#a88459", "#877460", "#c4bfaf", "#ffffff"];
    const palette = Array.from({ length: 256 }, (_, i) =>
      new THREE.Color(ramp[Math.floor(i / 36.5)]).lerp(
        new THREE.Color(ramp[Math.min(7, Math.floor(i / 36.5) + 1)]), (i % 36.5) / 36.5,
      ).convertLinearToSRGB()
    );
    const row = canvas.width * 4;
    const heights = data.slice();
    for (let i = row + 4; i < data.length - row - 4; i += 4) {
      const color = palette[heights[i]];
      const slope = heights[i + 4] + heights[i + row] - heights[i - 4] - heights[i - row];
      const shade = 255 * THREE.MathUtils.clamp(1 + slope * 0.016, 0.55, 1.35);
      data[i] = color.r * shade;
      data[i + 1] = color.g * shade;
      data[i + 2] = color.b * shade;
    }
    ctx.putImageData(pixels, 0, 0);
    borders();
    redraw();
  };
  elevation.src = "/images/india-elevation.png";
  texture.addEventListener("dispose", () => { elevation.onload = null; });
  return texture;
}

export function renderIndia(canvas, labels, { projection, states, country }, cities) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-180, 180, 150, -150, 1, 1000);
  camera.position.z = 500;

  const shapes = country.coordinates.map(([ring]) => new THREE.Shape(ring.map(point => {
    const [x, y] = projection(point);
    return new THREE.Vector2(x - 180, 150 - y);
  })));
  const geometry = new THREE.ExtrudeGeometry(shapes, { depth: 8, bevelEnabled: false });
  geometry.translate(0, 0, 2);
  const { position, uv } = geometry.attributes;
  for (let i = 0; i < position.count; i++) {
    uv.setXY(i, position.getX(i) / 360 + 0.5, position.getY(i) / 300 + 0.5);
  }
  const texture = reliefTexture(projection, states, country, draw);
  const face = new THREE.MeshBasicMaterial({ map: texture });
  const sides = new THREE.MeshStandardMaterial({ color: 0x92622c });
  const map = new THREE.Mesh(geometry, [face, sides]);
  scene.add(map);
  const light = new THREE.DirectionalLight(0xfff4da, 2.4);
  light.position.set(-2, 4, 5);
  scene.add(light, new THREE.AmbientLight(0xffffff, 1.65));

  const markers = cities.map(({ point: [x, y] }) => new THREE.Vector3(x - 180, 150 - y, 11));
  const projected = new THREE.Vector3();
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let frame;
  let start;
  let progress = reduced ? 1 : 0;

  function draw() {
    const ease = 1 - (1 - progress) ** 3;
    map.rotation.set(-0.95 + ease * 0.62, -1.15 + ease * 0.98, 0);
    map.scale.setScalar(0.48 + ease * 0.46);
    renderer.render(scene, camera);
    markers.forEach((marker, index) => {
      projected.copy(marker).applyMatrix4(map.matrixWorld).project(camera);
      const x = 180 + camera.right * projected.x;
      const y = 150 - camera.top * projected.y;
      labels.children[index].setAttribute("transform", `translate(${x} ${y})`);
    });
    labels.style.opacity = String(Math.max(0, (progress - 0.55) / 0.45));
  }

  function animate(now) {
    start ??= now;
    progress = Math.min(1, (now - start) / 950);
    draw();
    if (progress < 1) frame = requestAnimationFrame(animate);
  }

  function resize() {
    const { clientWidth, clientHeight } = canvas;
    if (!clientWidth || !clientHeight) return;
    renderer.setSize(clientWidth, clientHeight, false);
    const aspect = clientWidth / clientHeight;
    camera.right = Math.max(180, 150 * aspect);
    camera.left = -camera.right;
    camera.top = camera.right / aspect;
    camera.bottom = -camera.top;
    camera.updateProjectionMatrix();
    draw();
  }

  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  resize();
  if (!reduced) frame = requestAnimationFrame(animate);

  return () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
    for (const resource of [geometry, face, sides, texture]) resource.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
  };
}
