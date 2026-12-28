import { accent, type Drawing, ink, type Paint, type Point, paper, tau, teal } from "./Drawing.js";

function faceHeight(x: number, y: number) {
  const hill = (u: number, w: number, a: number, b: number) => Math.exp(-(((x - u) / a) ** 2 + ((y - w) / b) ** 2));
  return (
    0.44 * Math.sqrt(Math.max(0, 1 - x * x - y * y)) +
    0.36 * hill(0, 0.1, 0.145, 0.23) +
    0.12 * hill(0, -0.12, 0.18, 0.38) +
    0.09 * hill(0, 0.47, 0.32, 0.08) -
    0.06 * hill(0, 0.49, 0.24, 0.026) +
    0.04 * hill(0, 0.59, 0.22, 0.06) +
    0.12 * hill(0, 0.8, 0.36, 0.2) -
    0.06 * hill(0, 0.25, 0.22, 0.04) +
    [-1, 1].reduce(
      (z, s) =>
        z +
        0.11 * hill(s * 0.5, 0.17, 0.28, 0.24) -
        0.17 * hill(s * 0.36, -0.18, 0.26, 0.15) +
        0.11 * hill(s * 0.36, -0.35, 0.34, 0.09) +
        0.08 * hill(s * 0.36, -0.18, 0.16, 0.07),
      0,
    )
  );
}
// Precompute gradients once. Light and depth direction can change independently.
let relief: Float32Array | undefined;
let maskCanvas: HTMLCanvasElement | undefined;
const MASK_ROWS = 181;
function mask(d: Drawing, v: number, flip: boolean, show: boolean) {
  const sign = flip ? 1 : -1;
  const stride = 145;
  if (!relief) {
    relief = new Float32Array(stride * MASK_ROWS);
    for (let j = 0; j < MASK_ROWS; j++) {
      for (let i = 0; i < stride; i++) {
        relief[j * stride + i] = faceHeight((i - 72) / 72, (j - 90) / 90);
      }
    }
  }
  const heights = relief;
  const a = ((v - 50) * Math.PI) / 65,
    dx = Math.sin(a) * sign,
    dy = -Math.cos(a) * sign;
  const left = show ? 43 : 186;
  // Shade into a small image and draw that once: thousands of separate rectangles cost more than a frame.
  maskCanvas ??= document.createElement("canvas");
  maskCanvas.width = stride;
  maskCanvas.height = MASK_ROWS;
  const target = maskCanvas.getContext("2d");
  if (!target) {
    return;
  }
  const image = target.createImageData(stride, MASK_ROWS);
  for (let j = 1; j < 180; j++) {
    for (let i = 1; i < 144; i++) {
      if (((i - 72) / 72) ** 2 + ((j - 90) / 90) ** 2 > 1) {
        continue;
      }
      const k = j * stride + i;
      const nx = (Number(heights[k - 1]) - Number(heights[k + 1])) * 36,
        ny = (Number(heights[k - stride]) - Number(heights[k + stride])) * 45;
      const intensity = 92 + 134 * Math.max(0, (nx * dx + ny * dy + 0.83) / Math.hypot(nx, ny, 1));
      image.data.fill(Math.floor(intensity), 4 * k, 4 * k + 3);
      image.data[4 * k + 3] = 255;
    }
  }
  target.putImageData(image, 0, 0);
  d.c.drawImage(maskCanvas, left, 30, 2 * stride, 2 * MASK_ROWS);
  if (show) {
    d.line(495, 30, 495, 390, ink, 2);
    for (let i = 0; i < 180; i++) {
      const x = (j: number) => 495 + sign * 154 * Number(heights[j * stride + 72]);
      d.line(x(i), 30 + i * 2, x(i + 1), 32 + i * 2, teal, 4);
    }
  }
}
function person(d: Drawing, x: number, y: number, h: number, color: string) {
  d.at(x, y, 0, () => {
    d.c.scale(h / 100, h / 100);
    d.dot(0, -90, 10, color);
    d.line(0, -72, 0, -39, color, 22);
    for (const s of [-1, 1]) {
      d.line(s * 6, -39, s * 11, -5, color, 10);
      d.line(s * 9, -70, s * 20, -43, color, 8);
    }
  });
}
function room(d: Drawing, v: number, flip: boolean, show: boolean) {
  const camera = (v - 50) * 2;
  if (show) {
    d.poly(
      [
        [90, 335],
        [156, 190],
        [591, 90],
        [570, 335],
      ],
      "aliceblue",
      ink,
    );
    const x = 330 + camera;
    for (const [a, b] of [
      [186, 190],
      [546, 90],
    ] as const) {
      d.line(x, 390, a, b, teal, 2);
    }
    d.dot(x, 390, 10, ink);
    person(d, 186, 190, 73, flip ? teal : accent);
    person(d, 546, 90, 73, flip ? accent : teal);
    return;
  }
  // Scaling each rear corner along its original ray preserves the rectangular image at camera=0.
  const project = (x: number, y: number, z: number): Point => [330 + x - camera / z, 210 + y];
  const a = project(-174, -113, 1),
    b = project(174, -113, 1.5),
    e = project(174, 113, 1.5),
    f = project(-174, 113, 1);
  d.poly([[0, 0], [660, 0], b, a], "wheat", ink);
  d.poly([[0, 0], a, f, [0, 420]], "lightsteelblue", ink);
  d.poly([[660, 0], b, e, [660, 420]], "lightsteelblue", ink);
  d.poly([a, b, e, f], "cornsilk", ink);
  d.poly([f, e, [660, 420], [0, 420]], "burlywood", ink);
  for (let i = 0; i <= 8; i++) {
    const p = i / 8;
    d.line(f[0] * (1 - p) + e[0] * p, 323, p * 660, 420, ink, 1);
    d.line(0, 323 + p * p * 97, 660, 323 + p * p * 97, ink, 1);
  }
  person(d, f[0] + 30, 323, 193, flip ? teal : accent);
  person(d, e[0] - 30, 323, 193 / 1.5, flip ? accent : teal);
}
function corridor(d: Drawing, x: number, offset: number, flat: boolean, show: boolean) {
  const shift = flat ? 0 : offset;
  const height = flat ? 0 : 80;
  d.at(x, 210, 0, () => {
    if (show) {
      d.poly(
        [
          [-145, 0],
          [-57, height],
          [57, height],
          [145, 0],
        ],
        "lightblue",
        ink,
      );
      d.line(-145, 0, 145, 0, accent, 2);
      for (const side of [-1, 1]) {
        d.line(-offset, 166, side * 57, height, teal, 1.5);
      }
      d.dot(-offset, 166, 9, ink);
      return;
    }
    for (const s of [-1, 1]) {
      d.poly(
        [
          [s * 145, -165],
          [s * 145, 165],
          [s * 57 + shift, 65],
          [s * 57 + shift, -65],
        ],
        s === 1 ? "cadetblue" : "lightblue",
        ink,
      );
      d.poly(
        [
          [-145, s * 165],
          [145, s * 165],
          [57 + shift, s * 65],
          [-57 + shift, s * 65],
        ],
        s === 1 ? "wheat" : "aliceblue",
        ink,
      );
      for (let j = 1; j < 6; j++) {
        const p = j / 6,
          h = 165 - p * 100,
          a = s * (145 - 88 * p) + shift * p;
        d.line(a, -h, a, h, ink, 1.5);
        d.line(-145 + 88 * p + shift * p, s * h, 145 - 88 * p + shift * p, s * h, ink, 1);
      }
    }
    d.rect(shift - 57, -65, 114, 130, ink);
    d.rect(shift - 31, -30, 62, 95, "goldenrod");
    d.dot(shift + 20, 20, 4, ink);
  });
}
export const depth: Record<number, Paint> = {
  16: (d, { v, show, flip }) => {
    for (let i = 0; i < 3; i++) {
      const a = (tau * i) / 3 - Math.PI / 2;
      d.at(330 + 161 * Math.cos(a), 231 + 161 * Math.sin(a), a + Math.PI + (v * 0.018 + (flip ? Math.PI : 0)), () => {
        const c = d.c;
        c.beginPath();
        c.moveTo(0, 0);
        c.arc(0, 0, 54, Math.PI / 6, (11 * Math.PI) / 6);
        c.closePath();
        c.fillStyle = ink;
        c.fill();
        if (show) {
          c.strokeStyle = accent;
          c.lineWidth = 4;
          c.stroke();
        }
      });
    }
    if (show) {
      d.poly(
        [
          [330, 70],
          [469.44, 311.5],
          [190.56, 311.5],
        ],
        "transparent",
        teal,
        2,
      );
    }
  },
  17: (d, { v, show, flip }) => {
    d.rect(0, 0, 660, 420, flip ? paper : ink);
    for (const s of [-1, 1]) {
      d.at(330, 0, 0, () => {
        d.c.scale(s * (0.7 + v * 0.006), 1);
        d.path(
          "M-1 22H157Q155 43 123 57Q77 102 107 120Q120 133 95 151L60 191Q51 203 86 206L79 218Q71 225 91 232Q74 238 84 249Q99 254 87 269Q78 300 135 302Q146 321 46 346L42 365Q109 374 135 398H-1Z",
          flip ? ink : paper,
        );
        if (show) {
          d.path(
            "M123 57Q77 102 107 120Q120 133 95 151L60 191Q51 203 86 206L79 218Q71 225 91 232Q74 238 84 249Q99 254 87 269Q78 300 135 302",
            "transparent",
            accent,
            5,
          );
        }
      });
    }
  },
  19: (d, { v, show, flip }) =>
    d.at(330, 210, (v - 50) * 0.01, () => {
      d.path(
        "M-59 -63 Q-9 -149 111 -107 C234 -78 239 71 127 106 Q58 143 -34 99 Q-77 80 -72 37 Q-195 38 -247 6 Q-258 -16 -177 -9 L-68 -12 Q-277 -31 -254 -65 Q-251 -97 -59 -63Z",
        "wheat",
        ink,
        6,
      );
      d.dot(-20, -25, 15, ink);
      d.dot(-24, -30, 5, paper);
      d.path("M150 17 Q167 29 182 10", "transparent", ink, 4);
      if (show) {
        d.line(-215, -138, -163, -61, accent, 4);
        d.line(-218, 103, -156, 16, accent, 4);
        if (flip) {
          d.line(214, -32, 188, -15, teal);
        }
      } else if (flip) {
        d.dot(189, -13, 8, ink);
      }
    }),
  20: (d, { v, show, flip }) =>
    d.at(330, 240, 0, () => {
      if (flip) {
        d.c.scale(-1, 1);
      }
      // Three rotationally congruent arms meet with cyclic over/under junctions.
      for (let i = 0; i < 3; i++) {
        d.at(0, 0, (i * tau) / 3, () => {
          // Axes are in units of one half-edge and its equilateral altitude.
          // Each concave face shares its inner seam with the next rotated face.
          const gap = show ? 46 : v * 0.36;
          d.at(gap * 0.866, -gap * 0.5, 0, () => {
            d.c.scale(1, Math.sqrt(3));
            d.poly(
              [
                [-18, -110],
                [18, -110],
                [174, 46],
                [-102, 46],
                [-84, 28],
                [120, 28],
              ],
              ["steelblue", "darkcyan", "lightblue"][i] ?? ink,
              ink,
              1.5,
            );
          });
        });
      }
    }),
  36: (d, { v, show, flip }) => {
    for (const s of [-1, 1]) {
      d.at(330 + (show ? 0 : s * 158), 163, 0, () => {
        const a = show ? 0 : s === 1 ? (v * Math.PI) / 100 : 0;
        const top: Point[] = [
          [-121, -43],
          [51, -43],
          [121, 43],
          [-51, 43],
        ];
        if (!(show || flip)) {
          for (const [x, y] of top) {
            const u = x * Math.cos(a) - y * Math.sin(a),
              w = x * Math.sin(a) + y * Math.cos(a);
            d.line(u, w, u, w + 116, ink, 9);
          }
        }
        d.at(0, 0, a, () => {
          d.c.globalAlpha = show ? 0.6 : 1;
          d.poly(top, s === 1 ? "burlywood" : "sandybrown", ink, 4);
        });
      });
    }
  },
  37: (d, s) => room(d, s.v, s.flip, s.show),
  38: (d, { v, show, flip }) => {
    const a = (tau * v) / 100;
    const point = (u: number, w: number): Point => [330 + u * 215 * Math.cos(a), 179 + w * (118 + (flip ? 0 : 41 * u))];
    for (const u of [-1, -0.5, 0, 0.5, 1]) {
      d.line(...point(u, -1), ...point(u, 1), ink, 11);
    }
    for (const w of [-1, 0, 1]) {
      d.line(...point(-1, w), ...point(1, w), ink, 11);
    }
    if (show) {
      d.dot(...point(1, 0), 12, accent);
      d.line(330, 373, 330 + 32 * Math.cos(a), 373 + 32 * Math.sin(a), accent, 6);
      d.dot(330, 373, 6, teal);
    }
  },
  39: (d, s) => mask(d, s.v, s.flip, s.show),
  40: (d, { v, show, flip }) => {
    for (const x of [174, 486]) {
      corridor(d, x, (v - 50) * 1.1, flip, show);
    }
  },
};
