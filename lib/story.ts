// One camera pose per chapter of the home page: [turn deg, tilt deg, distance %, sideways shift in % of width]
export const poses = [
  [112, 80, 78, 0],
  [158, 70, 82, 20],
  [340, 14, 106, -22],
  [385, 152, 95, 22],
  [490, 74, 122, -21],
];

/** Pose at scroll progress p, where 0 is the first chapter and poses.length - 1 the last. */
export function poseAt(p: number) {
  const at = Math.min(Math.max(p, 0), poses.length - 1);
  const i = Math.min(Math.floor(at), poses.length - 2);
  const t = at - i;
  const eased = t * t * (3 - 2 * t); // settles on each chapter instead of gliding past it
  return poses[i].map((from, k) => from + (poses[i + 1][k] - from) * eased);
}
