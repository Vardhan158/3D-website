// Transition 01: one camera dollies through the entrance in the CP01 artwork.
//   0-200ms    approach; reflections build on the closed glass
//   200-600ms  the doors slide apart while the camera keeps moving
//   600-850ms  the door frame passes the lens and the reception settles
// CP02 -> CP01 plays the same timeline backwards.
export const WALKTHROUGH_MS = 850;
const APPROACH = 200;
const OPENED = 600;
const STEP = 12.5;

// Measured on the source frames, as fractions of their width and height.
const DOORWAY = { left: 0.666, right: 0.928, top: 0.377, bottom: 0.712 };
const JAMB = 0.011;
const RECEPTION_GRADUATE = 0.775;

const clamp = (value, low, high) => Math.min(high, Math.max(low, value));
const smooth = (from, to, t) => {
  const x = clamp((t - from) / (to - from), 0, 1);
  return x * x * (3 - 2 * x);
};
const hermite = (t, t0, t1, p0, p1, v0, v1) => {
  const h = t1 - t0;
  const x = (t - t0) / h;
  return (
    (2 * x ** 3 - 3 * x ** 2 + 1) * p0 +
    (x ** 3 - 2 * x ** 2 + x) * h * v0 +
    (3 * x ** 2 - 2 * x ** 3) * p1 +
    (x ** 3 - x ** 2) * h * v1
  );
};
// Camera travel 0..1, without a stop between the three phases.
const travel = (t) => {
  if (t <= APPROACH) return hermite(t, 0, APPROACH, 0, 0.24, 0, 0.0018);
  if (t <= OPENED)
    return hermite(t, APPROACH, OPENED, 0.24, 0.84, 0.0018, 0.0013);
  return hermite(t, OPENED, WALKTHROUGH_MS, 0.84, 1, 0.0013, 0);
};

function buildFrames(main, reception, restScale, reverse) {
  const W = main.clientWidth;
  const H = main.clientHeight;
  // Match the entrance photo before the doors open.
  const imageW = Math.max(W, (H * 16) / 9);
  const imageH = (imageW * 9) / 16;
  const imageX = 0.72 * (W - imageW);
  // Use the actual reception crop, including its portrait width limit.
  const frame = reception.querySelector(".reception-frame");
  const stage = frame.parentElement.getBoundingClientRect();
  const photo = frame.getBoundingClientRect();
  const graduateX = (photo.left - stage.left + RECEPTION_GRADUATE * photo.width) * W / stage.width;
  const [originX, originY] = reception.firstElementChild.style
    .getPropertyValue("--camera-origin")
    .split(" ")
    .map((value) => parseFloat(value) / 100);

  const halfW = ((DOORWAY.right - DOORWAY.left) / 2) * imageW;
  const halfH = ((DOORWAY.bottom - DOORWAY.top) / 2) * imageH;
  const seamX = imageX + ((DOORWAY.left + DOORWAY.right) / 2) * imageW;
  const seamY = ((DOORWAY.top + DOORWAY.bottom) / 2) * imageH;
  const toImageRight = imageX + imageW - seamX;

  // Aim where the outdoor graduate has left the frame, at the left jamb,
  // before the right jamb uncovers the graduate in the reception.
  const exitScale = Math.max(1, W / (halfW + toImageRight));
  const endX = Math.min(W / 2, halfW * exitScale);
  const endScale =
    1.04 * Math.max((W - endX) / halfW, endX / halfW, H / 2 / halfH);

  const frames = {
    arrival: [],
    arrivalStage: [],
    room: [],
    roomStage: [],
    doors: [],
    panes: [[], []],
    glass: [],
    haze: [],
  };
  let room = 0;
  for (let t = 0; t <= WALKTHROUGH_MS; t += STEP) {
    const offset = t / WALKTHROUGH_MS;
    const scale = endScale ** travel(t);
    // Never pan past the right edge of the entrance artwork.
    const x = Math.max(
      W - toImageRight * scale + 1,
      seamX + (endX - seamX) * smooth(0, 230, t),
    );
    const y = seamY + (H / 2 - seamY) * smooth(0, OPENED, t);

    const left = x - halfW * scale;
    const right = x + halfW * scale;
    const top = y - halfH * scale;
    const bottom = y + halfH * scale;
    const viewLeft = Math.max(0, left);
    const viewRight = Math.min(W, right);
    const viewTop = Math.max(0, top);
    const viewBottom = Math.min(H, bottom);

    // The reception always covers the doorway, with its graduate kept just
    // beyond the right jamb until the doorway outgrows the viewport.
    room = Math.max(
      room,
      Math.min(
        1,
        1.02 *
          Math.max(
            (viewRight - viewLeft) / graduateX,
            (viewBottom - viewTop) / H,
          ),
      ),
    );
    let roomScale = room;
    let roomX = clamp(right - graduateX * room, viewRight - W * room, viewLeft);
    let roomY = clamp(y - (H / 2) * room, viewBottom - H * room, viewTop);
    if (reverse) {
      // Leave from wherever the CP02 ambient push had reached.
      const rest = (restScale - 1) * smooth(OPENED, WALKTHROUGH_MS, t);
      roomScale += rest;
      roomX -= originX * W * rest;
      roomY -= originY * H * rest;
    }

    const open = 101 * smooth(APPROACH, OPENED, t);
    frames.arrival.push({
      offset,
      transform: `translate(${x - seamX * scale}px, ${y - seamY * scale}px) scale(${scale})`,
    });
    frames.arrivalStage.push({
      offset,
      transform: `scale(${reverse ? 1 : 1 + (restScale - 1) * (1 - smooth(0, APPROACH, t))})`,
    });
    frames.room.push({
      offset,
      // Swapped in only behind fully reflective glass.
      opacity: t >= 162.5 ? 1 : 0,
      clipPath: `inset(${viewTop}px ${W - viewRight}px ${H - viewBottom}px ${viewLeft}px)`,
    });
    frames.roomStage.push({
      offset,
      transform: `translate(${roomX}px, ${roomY}px) scale(${roomScale})`,
    });
    frames.doors.push({
      offset,
      opacity: smooth(0, 150, t),
      transform: `translate(${left}px, ${top}px) scale(${scale / endScale})`,
    });
    frames.panes[0].push({ offset, transform: `translateX(${-open}%)` });
    frames.panes[1].push({ offset, transform: `translateX(${open}%)` });
    frames.glass.push({ offset, opacity: 1 - 0.5 * smooth(APPROACH, 380, t) });
    frames.haze.push({
      offset,
      opacity: smooth(40, 180, t) * (1 - smooth(470, 650, t)),
    });
  }
  // Laid out at its largest size so the frame stays sharp up close.
  const doorSize = {
    width: `${2 * halfW * endScale}px`,
    height: `${2 * halfH * endScale}px`,
    "--jamb": `${JAMB * imageW * endScale}px`,
  };
  return { frames, doorSize };
}

// `restScale` is the outgoing scene's ambient push.
export function playWalkthrough(main, doors, { reverse, restScale = 1 }) {
  const arrival = main.querySelector("#arrival");
  const reception = main.querySelector("#about-kgs");
  const { frames, doorSize } = buildFrames(main, reception, restScale, reverse);
  for (const [name, value] of Object.entries(doorSize))
    doors.style.setProperty(name, value);
  main.classList.add("is-walking");

  const panes = [...doors.children];
  const animations = [
    [arrival, frames.arrival],
    [arrival.firstElementChild, frames.arrivalStage],
    [reception, frames.room],
    [reception.firstElementChild, frames.roomStage],
    [doors, frames.doors],
    [panes[0], frames.panes[0]],
    [panes[1], frames.panes[1]],
    [panes[0].firstElementChild, frames.glass],
    [panes[1].firstElementChild, frames.glass],
    [main.querySelector(".entrance-haze"), frames.haze],
  ].map(([element, keyframes]) => {
    const animation = element.animate(keyframes, {
      duration: WALKTHROUGH_MS,
      direction: reverse ? "reverse" : "normal",
      fill: "both",
    });
    animation.currentTime = 0;
    return animation;
  });

  const cancel = () => {
    window.removeEventListener("resize", finish);
    animations[0].onfinish = null;
    for (const animation of animations) animation.cancel();
    main.classList.remove("is-walking");
  };
  const controller = {
    cancel,
    // Keep the original crop and ambient scale across rapid direction changes.
    turnBack() {
      const now = controller.elapsed;
      for (const animation of animations) {
        animation.currentTime = now;
        animation.playbackRate *= -1;
        animation.play();
      }
    },
    get elapsed() {
      return Number(animations[0].currentTime ?? 0);
    },
    setPlaying(playing) {
      const now = controller.elapsed;
      for (const animation of animations) {
        if (playing && animation.playState === "paused") animation.play();
        if (!playing) {
          animation.pause();
          // Composited layers can otherwise stop a frame apart.
          animation.currentTime = now;
        }
      }
    },
  };
  function finish() {
    cancel();
    controller.onfinish?.();
  }
  animations[0].onfinish = finish;
  // The frames are in pixels, so a resize or rotation lands on the checkpoint.
  window.addEventListener("resize", finish);
  return controller;
}
