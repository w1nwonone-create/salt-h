// Die lines in a 600 × 640 em box. Counterforms are cut using the even-odd rule.
export const dies = {
  S: "M278-122H83C79-172 45-188-12-188C-59-188-82-171-82-145C-82-109-30-100 84-73C231-38 293 13 293 120C293 260 175 335 1 335C-196 335-289 254-294 101H-95C-93 157-57 187 9 187C68 187 89 169 89 143C89 107 40 95-78 67C-216 34-284-18-284-129C-284-257-179-335-7-335C175-335 270-265 278-122Z",
  A: "M-330 320L-111-320H111L330 320H118L90 211H-90L-118 320ZM-55 68H55L0-144Z",
  L: "M-259-320H-45V139H259V320H-259Z",
  T: "M-303-320H303V-143H106V320H-106V-143H-303Z",
  H: "M-297-320H-94V-99H94V-320H297V320H94V83H-94V320H-297Z",
};
export type Letter = keyof typeof dies;
export const letters = Object.keys(dies) as Letter[];
const { cos, sin, PI } = Math;
type Paint = CanvasRenderingContext2D;
function ramp(ctx: Paint, from: number[], to: number[], colors: [number, string][]) {
  const paint = ctx.createLinearGradient(from[0], from[1], to[0], to[1]);
  for (const [at, color] of colors) paint.addColorStop(at, color);
  return paint;
}

export type Pose = {
  yaw: number; pitch: number; roll: number; depth: number; twist: number; gleam: number;
};
export const rest: Pose = { yaw: -.71, pitch: -.28, roll: -.41, depth: 405, twist: .25, gleam: 0 };

export function printLetter(ctx: Paint, die: Path2D, pose: Pose, size: number) {
  const { yaw, pitch, roll, depth, twist, gleam } = pose;
  const cy = cos(yaw), sy = sin(yaw), cx = cos(pitch), sx = sin(pitch);
  const layers = 26;
  ctx.save();
  ctx.clearRect(0, 0, size, size);
  ctx.scale(size / 1000, size / 1000);
  ctx.translate(500, 500);
  ctx.rotate(roll);
  const zoom = Math.min(.92, 1020 / Math.hypot(680, 680, depth));
  ctx.scale(zoom, zoom);
  const reflect = sin(gleam + yaw * 1.4);
  const surface = ramp(ctx, [-310, -360], [260 + reflect * 130, 335], [
    [0,"#051682"],[.16,"#1028d7"],[.39,"#1d42fc"],[.56,"#112cf0"],
    [.78,"#061bad"],[.94,"#0c24d1"],[1,"#536ffc"],
  ]);
  const foil = ramp(ctx, [-330, -280], [315, 280], [
    [0,"#f7ffff"],[.18,"#829fea"],[.32,"#fff"],[.5,"#1835a5"],
    [.68,"#effaff"],[.86,"#7a94ff"],[1,"#00135e"],
  ]);
  const inner = ramp(ctx, [-250, -300], [120, 300], [
    [0,"#152695"],[.18,"#030d50"],[.365,"#3344a1"],[.4,"#a5baf6"],
    [.429,"#162b9c"],[.47,"#050e63"],[.67,"#020842"],[.84,"#1b35a5"],[1,"#070c3d"],
  ]);
  // Orthographic projection. Reverse the draw order when the back face turns toward us.
  for (let i = 0; i <= layers; i++) {
    const t = i / layers;
    const z = (t - .5) * depth * (cy >= 0 ? 1 : -1);
    const light = .5 + .5 * cos(t * PI * 3 + reflect * 2);
    ctx.save();
    ctx.transform(cy, sy * sx, 0, cx, sy * z, -cy * sx * z);
    ctx.rotate((t - .5) * twist);
    ctx.lineJoin = "round";
    ctx.lineWidth = 7;
    ctx.strokeStyle = "#061054";
    ctx.stroke(die);
    ctx.lineWidth = 4;
    ctx.strokeStyle = foil;
    ctx.stroke(die);
    ctx.fillStyle = i === layers ? surface : inner;
    ctx.fill(die, "evenodd");
    if (i === layers) {
      ctx.clip(die, "evenodd");
      const l = reflect * 380;
      ctx.fillStyle = ramp(ctx, [l - 450, -260], [l + 450, 260], [
        [0,"#cedfff00"],[.26,"#bcd8ff00"],[.36,"#bcd8ff22"],[.48,"#bcd8ff00"],
        [.58,"#edfaff09"],[.68,"#bcd8ff35"],[.96,"#abcfff00"],
      ]);
      ctx.fillRect(-360, -360, 720, 720);
      ctx.strokeStyle = "#879eff";
      ctx.lineWidth = 2;
      ctx.stroke(die);
    } else {
      ctx.strokeStyle = "rgba(74,114,255," + (.18 + .78 * light) + ")";
      ctx.lineWidth = 2;
      ctx.stroke(die);
    }
    ctx.restore();
  }
  ctx.restore();
}
