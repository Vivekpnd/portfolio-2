import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

function outline(w: number, h: number, r: number) {
  const shape = new T.Shape(),
    x = w / 2,
    y = h / 2;
  shape.moveTo(-x + r, -y);
  shape.lineTo(x - r, -y);
  shape.absarc(x - r, -y + r, r, -Math.PI / 2, 0, false);
  shape.lineTo(x, y - r);
  shape.absarc(x - r, y - r, r, 0, Math.PI / 2, false);
  shape.lineTo(-x + r, y);
  shape.absarc(-x + r, y - r, r, Math.PI / 2, Math.PI, false);
  shape.lineTo(-x, -y + r);
  shape.absarc(-x + r, -y + r, r, Math.PI, Math.PI * 1.5, false);
  shape.closePath();
  return shape;
}
export async function mount(canvas: HTMLCanvasElement, id: number) {
  const phone = [0, 2, 6].includes(id);
  const images = await Promise.all(
    (phone ? [0, 1] : [0]).map((j) =>
      new T.TextureLoader().loadAsync("/screens/" + id + "-" + j + ".png"),
    ),
  );
  const r = new T.WebGLRenderer({ canvas, antialias: true, alpha: true });
  r.setPixelRatio(Math.min(2, devicePixelRatio));
  const scene = new T.Scene(),
    group = new T.Group();
  scene.add(group);
  const camera = new T.PerspectiveCamera(32, 1, 0.1, 100);
  const pm = new T.PMREMGenerator(r),
    room = new RoomEnvironment();
  const env = pm.fromScene(room, 0.04);
  room.dispose();
  pm.dispose();
  scene.environment = env.texture;
  const metal = new T.MeshStandardMaterial({
    color: 0xb2b6bc,
    metalness: 1,
    roughness: 0.23,
  });
  const glass = new T.MeshStandardMaterial({
    color: 0x060708,
    metalness: 0.6,
    roughness: 0.14,
  });
  const width = phone ? 2.05 : 6.36,
    height = phone ? 4.32 : 4.14;
  images.forEach((tex, i) => {
    tex.colorSpace = T.SRGBColorSpace;
    tex.anisotropy = Math.min(8, r.capabilities.getMaxAnisotropy());
    const body = new T.Group();
    group.add(body);
    if (phone) {
      body.position.set(i ? 1.31 : -1.31, i ? 0.13 : -0.13, i ? -0.28 : 0.28);
      body.rotation.z = i ? 0.09 : -0.09;
    }
    function part(
      w: number,
      h: number,
      d: number,
      rad: number,
      mat: T.Material,
      x: number,
      y: number,
      z: number,
    ) {
      const bevel = Math.min(0.036, d * 0.32);
      const geometry =
        w > 1
          ? new T.ExtrudeGeometry(
              outline(w - 2 * bevel, h - 2 * bevel, phone ? 0.28 : 0.18),
              {
                depth: d - 2 * bevel,
                bevelSize: bevel,
                bevelThickness: bevel,
                bevelSegments: 5,
                curveSegments: 14,
              },
            ).center()
          : new RoundedBoxGeometry(w, h, d, 5, rad);
      const mesh = new T.Mesh(geometry, mat);
      mesh.position.set(x, y, z);
      body.add(mesh);
    }
    const rim = phone ? 0.18 : 0.3;
    part(width + rim, height + rim, 0.23, 0.105, metal, 0, 0, 0);
    part(
      width + rim - 0.04,
      height + rim - 0.04,
      0.057,
      0.026,
      glass,
      0,
      0,
      0.114,
    );

    const surface = new T.ShapeGeometry(
      outline(width, height, phone ? 0.227 : 0.1),
      18,
    );
    const pos = surface.attributes.position;
    for (let v = 0; v < pos.count; v++)
      surface.attributes.uv.setXY(
        v,
        pos.getX(v) / width + 0.5,
        pos.getY(v) / height + 0.5,
      );
    const display = new T.Mesh(surface, new T.MeshBasicMaterial({ map: tex }));
    display.position.z = 0.145;
    body.add(display);
    part(
      phone ? 0.56 : 0.06,
      phone ? 0.132 : 0.06,
      0.018,
      0.009,
      glass,
      0,
      height / 2 + (phone ? -0.11 : 0.074),
      0.154,
    );
    part(0.05, 0.56, 0.085, 0.025, metal, (width + rim) / 2, 0.66, 0);
    part(0.045, 0.68, 0.08, 0.02, metal, -(width + rim) / 2, 0.53, 0);
    const ring = new T.Mesh(
      new T.CylinderGeometry(0.16, 0.16, 0.07, 48),
      metal,
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.set(width / 2 - 0.24, height / 2 - 0.22, -0.13);
    body.add(ring);
    const lens = new T.Mesh(
      new T.CylinderGeometry(0.125, 0.125, 0.08, 48),
      glass,
    );
    lens.position.copy(ring.position);
    lens.position.z -= 0.012;
    lens.rotation.x = Math.PI / 2;
    body.add(lens);
  });
  group.rotation.set(0.1, -0.56, -0.055);
  let goal = -0.24,
    pitch = 0.08,
    frame = 0,
    drag = false,
    x = 0,
    y = 0;
  const reduced = matchMedia("(prefers-reduced-motion:reduce)");
  function render() {
    frame = 0;
    const t = reduced.matches ? 1 : 0.14;
    group.rotation.y += (goal - group.rotation.y) * t;
    group.rotation.x += (pitch - group.rotation.x) * t;
    r.render(scene, camera);
    if (
      Math.abs(goal - group.rotation.y) + Math.abs(pitch - group.rotation.x) >
      0.0005
    )
      queue();
  }
  function queue() {
    if (!frame) frame = requestAnimationFrame(render);
  }
  const resize = new ResizeObserver(() => {
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    if (!w || !h) return;
    camera.aspect = w / h;
    camera.position.z = Math.max(
      phone ? 10.6 : 10.8,
      (phone ? 11.8 : 13.7) / camera.aspect,
    );
    camera.updateProjectionMatrix();
    r.setSize(w, h, false);
    queue();
  });
  resize.observe(canvas);
  function down(e: PointerEvent) {
    canvas.setPointerCapture(e.pointerId);
    drag = true;
    x = e.clientX;
    y = e.clientY;
  }
  function move(e: PointerEvent) {
    if (!drag) return;
    goal += (e.clientX - x) * 0.012;
    pitch = T.MathUtils.clamp(pitch + (e.clientY - y) * 0.006, -0.7, 0.7);
    x = e.clientX;
    y = e.clientY;
    queue();
  }
  function up() {
    drag = false;
  }
  canvas.addEventListener("pointerdown", down);
  canvas.addEventListener("pointermove", move);
  canvas.addEventListener("lostpointercapture", up);
  return {
    turn(dx: number) {
      goal += dx;
      queue();
    },
    destroy() {
      cancelAnimationFrame(frame);
      resize.disconnect();
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("lostpointercapture", up);
      scene.traverse((obj) => {
        if (obj instanceof T.Mesh) {
          obj.geometry.dispose();
          obj.material.dispose();
        }
      });
      images.forEach((t) => t.dispose());
      env.dispose();
      r.dispose();
    },
  };
}
