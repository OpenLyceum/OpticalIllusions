import { accent, gray, ink, type Paint, paper, tau, teal } from "./Drawing.js";
export const geometry: Record<number, Paint> = {
  2: (d, { v, show, flip }) => {
    const gap = (y: number) => 265 - v * (400 - y) * 0.0057;
    if (!show) {
      d.at(330, 210, flip ? Math.PI : 0, () => {
        for (let i = 0; i < 14; i++) {
          const y = 16 + 2.15 * i * i;
          d.line(-gap(y), y - 210, gap(y), y - 210, gray(162), 2 + i * 0.35);
        }
        for (const s of [-1, 1]) {
          d.line(s * gap(0), -210, s * gap(420), 210, ink, 6);
        }
      });
    }
    for (const y of [104, 316]) {
      d.line(254, y, 406, y, accent, 13);
    }
    if (show) {
      for (const x of [254, 406]) {
        d.line(x, 68, x, 352, teal, 2);
      }
    }
  },
  3: (d, { v, show, flip }) => {
    for (const s of [-1, 1]) {
      const x = 330 + s * 165,
        r = s === (flip ? -1 : 1) ? 44 : 12;
      if (!show) {
        for (let i = 0; i < 6; i++) {
          const a = (i * tau) / 6,
            gap = 36 + r + 10 + v * 0.29;
          d.dot(x + gap * Math.cos(a), 210 + gap * Math.sin(a), r, ink);
        }
      }
      d.dot(x, 210, 36, accent);
    }
    if (show) {
      for (const y of [174, 246]) {
        d.line(102, y, 558, y, teal, 2);
      }
    }
  },
  4: (d, { v, show, flip }) => {
    const h = 120 + v * 1.6,
      x = flip ? 230 : 330;
    d.line(230, 330, 430, 330);
    d.line(x, 330, x, 330 - h);
    if (show) {
      d.line(230, 350, 230 + h, 350, accent);
      for (const a of [230, 430]) {
        d.line(a, 315, a, 368, teal, 2);
      }
    }
  },
  5: (d, { v, show, flip }) => {
    const c = d.c;
    for (const s of [-1, 1]) {
      const offset = (v - 50) * 0.84;
      d.at(330 + (show ? 0 : s * offset * (flip ? -1 : 1)), 470 + (show ? 0 : 68 * s), 0, () => {
        c.beginPath();
        c.arc(0, 0, 340, -2.27, -0.872);
        c.arc(0, 0, 260, -0.872, -2.27, true);
        c.closePath();
        c.fillStyle = s < 0 ? teal : accent;
        c.globalAlpha = show ? 0.55 : 1;
        c.fill();
        c.strokeStyle = ink;
        c.lineWidth = 2;
        c.stroke();
      });
    }
  },
  6: (d, { v, show, flip }) => {
    d.rect(0, 0, 660, 420, gray(flip ? 64 : 126));
    for (let j = 0; j < 9; j++) {
      for (let i = -2; i < 13; i++) {
        d.rect(i * 56 + (j % 2) * v * 0.56, j * 56 - 16, 56, 52, gray(i % 2 ? 14 : 240));
      }
    }
    if (show) {
      for (let j = 1; j <= 7; j++) {
        d.line(0, j * 56 - 18, 660, j * 56 - 18, accent, 2);
      }
    }
  },
  7: (d, { v, show, flip }) => {
    for (let i = 0; i < 8; i++) {
      d.at(85 + i * 70, 210, 0, () => {
        d.line(0, -170, 0, 170, ink, 4);
        if (!show) {
          for (let y = -155; y <= 155; y += 22) {
            const a = ((15 + v * 0.6) * Math.PI) / 180,
              x = 25 * Math.sin(a),
              dy = 25 * Math.cos(a) * (i % 2 ? 1 : -1) * (flip ? -1 : 1);
            d.line(-x, y - dy, x, y + dy, ink, 2);
          }
        }
      });
    }
    if (show) {
      for (const y of [40, 380]) {
        d.line(70, y, 590, y, teal, 2);
      }
    }
  },
  8: (d, { v, show, flip }) => {
    const m = flip ? 0.56 : -0.56,
      y = (x: number) => 210 + m * (x - 330),
      e = v - 50;
    d.line(70, y(70), 260, y(260));
    d.line(400, y(400) + e, 590, y(590) + e);
    d.rect(260, 0, 140, 420, gray(show ? 225 : 160));
    if (show) {
      d.line(260, y(260), 590, y(590), teal, 2);
      d.line(400, y(400), 400, y(400) + e, accent, 5);
    }
  },
  9: (d, { v, show, flip }) => {
    if (!show) {
      for (let i = 0; i < 40; i++) {
        const a = (i * Math.PI) / 40,
          x = 450 * Math.cos(a),
          y = 450 * Math.sin(a);
        d.line(330 - x, 210 - y, 330 + x, 210 + y, ink, 1.6);
      }
    }
    for (const s of [-1, 1]) {
      const offset = s * (42 + v);
      if (flip) {
        d.line(18, 210 + offset, 642, 210 + offset, accent, 5);
      } else {
        d.line(330 + offset, 18, 330 + offset, 402, accent, 5);
      }
    }
  },
  10: (d, { v, show, flip }) => {
    for (const s of [-1, 1]) {
      d.at(330 + (show ? 0 : s * (140 + v * 0.36)), 210, 0, () => {
        if (flip) {
          d.c.scale(-1, 1);
        }
        d.rect(-140, -198, 280, 396, "lightblue");
        d.poly(
          [
            [-130, 198],
            [47, -169],
            [99, -169],
            [56, 198],
          ],
          paper,
          ink,
        );
        d.poly(
          [
            [99, -169],
            [121, -151],
            [112, 198],
            [56, 198],
          ],
          "slategray",
          ink,
        );
        for (let i = 0; i < 10; i++) {
          const f = (i / 10) ** 1.65,
            y = -165 + f * 364,
            l = 45 - 175 * f,
            w = 54 + 130 * f;
          d.line(l, y, l + w, y, ink, 3);
          for (let j = 1; j <= 5; j++) {
            d.line(l + (j * w) / 6, y + 3, l + (j * w) / 6 - 2, y + 10 + f * 21, ink, w / 14);
          }
        }
        if (show) {
          d.line(-37, 198, 73, -169, accent, 4);
        }
      });
    }
  },
};
