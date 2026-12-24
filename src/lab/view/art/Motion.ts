import { accent, type Drawing, gray, ink, type Paint, patch, tau, teal } from "./Drawing.js";

function cross(d: Drawing) {
  d.line(322, 210, 338, 210, ink, 2);
  d.line(330, 202, 330, 218, ink, 2);
}
function ring(d: Drawing, x: number, y: number, r: number, reverse: boolean, show: boolean) {
  const c = d.c;
  const colors = [12, 86, 247, 174];
  for (let i = 0; i < 80; i++) {
    const a = (tau * i) / 80,
      b = a + tau / 80 + 0.002;
    c.beginPath();
    c.arc(x, y, r, a, b);
    c.arc(x, y, r * 0.46, b, a, true);
    c.closePath();
    c.fillStyle = gray(colors[reverse ? 3 - (i % 4) : i % 4] ?? 0);
    c.fill();
  }
  if (show) {
    d.line(x - r, y, x + r, y, accent, 2);
    d.line(x, y - r, x, y + r, accent, 2);
  }
}
function cloud(d: Drawing, x: number, n: number, equalInk: boolean, show: boolean) {
  // A seeded shuffle takes distinct cells with enough margin for jitter.
  let seed = 123 + n * 13 + x;
  const random = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  const cells = Array.from({ length: 100 }, (_, i) => i);
  for (let i = 0; i < n; i++) {
    const j = i + Math.floor(random() * (100 - i));
    const cell = Number(cells[j]);
    cells[j] = Number(cells[i]);
    const a = x + ((cell % 10) - 4.5) * 25 + random() * 5 - 2.5,
      b = 210 + (Math.floor(cell / 10) - 4.5) * 25 + random() * 5 - 2.5;
    d.dot(a, b, equalInk ? 4.8 * Math.sqrt(40 / n) : 6, show && i % 10 < 5 ? teal : ink);
    if (show) {
      d.c.font = "12px sans-serif";
      d.c.fillStyle = accent;
      d.c.fillText(String(i + 1), a + 6, b - 3);
    }
  }
}
export const motion: Record<number, Paint> = {
  27: (d, { v, t, show }) => {
    const w = 126 + v * 3.2,
      h = 380 - v * 2.5,
      c = d.c;
    c.save();
    c.beginPath();
    c.roundRect(330 - w / 2, 210 - h / 2, w, h, 26);
    if (!show) {
      c.clip();
    }
    const x = (t * 34) % 96;
    for (let i = -10; i < 10; i++) {
      const a = x + 96 * i;
      d.line(a - 210, 420, a + 210, 0, teal, 32);
      if (show) {
        d.dot(a, 210, 9, accent);
      }
    }
    c.restore();
    c.beginPath();
    c.roundRect(330 - w / 2, 210 - h / 2, w, h, 26);
    c.lineWidth = 4;
    c.strokeStyle = ink;
    c.stroke();
    if (show) {
      d.line(230, 110, 414, 110, accent, 6);
      d.poly(
        [
          [406, 96],
          [436, 110],
          [406, 124],
        ],
        accent,
      );
    }
  },
  28: (d, { v, show }) => {
    d.at(330, 210, (v * Math.PI) / 200, () => {
      d.rect(-118, -118, 236, 236, teal);
      if (show) {
        d.line(-118, -128, 118, -128, accent, 3);
        for (const x of [-118, 118]) {
          d.line(x, -138, x, -118, accent, 3);
        }
      }
    });
    if (!show) {
      d.rect(0, 158, 660, 104, ink);
      d.rect(278, 0, 104, 420, ink);
    }
  },
  29: (d, { v, t, show }) => {
    const x = 48 + v * 1.44,
      phase = Math.floor(t / 0.55 + 1e-9) % 2;
    for (const s of [-1, 1]) {
      if (show) {
        d.line(330 - x, 210 + s * 96, 330 + x, 210 + s * 96, teal, 3);
        d.line(330 + s * x, 114, 330 + s * x, 306, accent, 3);
        d.dot(330 + s * x, 210 - s * (phase ? -96 : 96), 16, gray(177));
      }
      d.dot(330 + s * x, 210 + s * (phase ? -96 : 96), 16, ink);
    }
  },
  30: (d, { v, flip, show }) => {
    d.rect(0, 0, 660, 420, gray(130));
    for (let j = 0; j < 2; j++) {
      for (let i = 0; i < 3; i++) {
        ring(d, 115 + 215 * i, 107 + 206 * j, 58 + v * 0.42, ((i + j) % 2 === 0) !== flip, show);
      }
    }
    cross(d);
  },
  31: (d, { v, flip, show, test }) => {
    d.rect(0, 0, 660, 420, gray(195));
    if (!(test || show)) {
      const color = `hsl(${3.6 * v} 67% 52%)`;
      if (flip) {
        d.rect(216, 96, 228, 228, color);
      } else {
        d.dot(330, 210, 126, color);
      }
    }
    cross(d);
  },
  32: (d, { v, flip, show }) => {
    d.rect(0, 0, 660, 420, gray(186));
    for (let i = 0; i < 6; i++) {
      const a = (i * tau) / 6,
        r = 85 + v * 0.85,
        x = 330 + r * Math.cos(a),
        y = 210 + r * Math.sin(a);
      const g = d.c.createRadialGradient(x, y, 0, x, y, 44);
      g.addColorStop(0, flip ? gray(159) : patch);
      g.addColorStop(1, gray(186));
      d.dot(x, y, 44, g);
      if (show) {
        d.c.strokeStyle = ink;
        d.c.lineWidth = 1;
        d.c.stroke();
      }
    }
    cross(d);
  },
  33: (d, { v, t, flip, show }) => {
    d.rect(0, 0, 660, 420, gray(171));
    const travel = t * (18 + v * 0.6) * (flip ? -1 : 1);
    for (let i = 0; i < 460; i++) {
      const x = ((i * 239) % 680) - 15,
        y = ((((i * 137 + travel) % 440) + 440) % 440) - 10;
      d.line(x, y, x + 8 + (i % 23), y, gray(114 + (i % 108)), 2 + (i % 4));
    }
    cross(d);
    if (show) {
      for (let j = 0; j < 6; j++) {
        d.line(0, j * 76 + 18, 660, j * 76 + 18, teal, 2);
      }
    }
  },
  34: (d, { v, test, flip, show }) => {
    const c = d.c;
    c.save();
    c.beginPath();
    c.arc(330, 210, 174, 0, tau);
    c.clip();
    const a = test || show ? (v - 50) * 0.25 : flip ? -15 : 15;
    d.at(330, 210, (a * Math.PI) / 180, () => {
      for (let i = -180; i <= 180; i += 20) {
        d.rect(i, -240, 10, 480, gray(110));
      }
    });
    c.restore();
    cross(d);
    if (show) {
      d.line(330, 18, 330, 402, accent, 3);
    }
  },
  35: (d, { v, test, flip, show }) => {
    const less = 10 + Math.floor(v / 5) * 2;
    for (const side of [-1, 1]) {
      const count = test || show ? 40 : side < 0 ? less : 100 - less;
      cloud(d, 330 + side * 164, count, flip, show);
    }
    cross(d);
  },
};
