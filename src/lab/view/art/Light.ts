import { accent, gray, ink, type Paint, shadow, tau, teal } from "./Drawing.js";

const white = "white";
export const light: Record<number, Paint> = {
  11: (d, { v, show, flip }) => {
    const c = d.c;
    // Both samples lie on the same projected row, in the full umbra and full light.
    const lit = 155 + v,
      shade = 110 / lit;
    d.at(110, 100, 0, () => {
      c.transform(54, -8, 6, 37, 0, 0);
      for (let row = 0; row < 8; row++) {
        for (let col = 0; col < 8; col++) {
          const code = (row + col) % 2 ? 110 : lit;
          d.rect(col, row, 1.005, 1.005, gray(code));
        }
      }
      const g = c.createLinearGradient(0, 0, 8, 0);
      for (const [x, a] of [
        [0, 0],
        [2.6, 0],
        [3.4, 1],
        [5.6, 1],
        [6.4, 0],
        [8, 0],
      ] as const) {
        g.addColorStop(x / 8, shadow(a * (1 - shade)));
      }
      d.rect(0, 1.5, 8, 6.5, g);
    });
    const x = 362,
      y = 120;
    const coat = c.createLinearGradient(x - 64, 0, x + 64, 0);
    coat.addColorStop(0, "darkslategray");
    coat.addColorStop(0.65, "mediumaquamarine");
    coat.addColorStop(1, teal);
    d.rect(x - 64, 40, 128, y - 40, coat);
    for (const h of [y, 40]) {
      c.beginPath();
      c.ellipse(x, h, 64, 23, 0, 0, tau);
      c.fillStyle = h === y ? coat : "aquamarine";
      c.fill();
    }
    if (show) {
      d.line(218, 254.5, 380, 230.5, gray(110), 24);
    }
    for (const [i, px, py] of [
      [0, 218, 254.5],
      [1, 380, 230.5],
    ] as const) {
      c.font = "bold 17px sans-serif";
      c.fillStyle = white;
      c.textAlign = "center";
      c.fillText(i ? "B" : "A", px, py + 6);
    }
    if (flip) {
      d.rect(0, 0, 660, 420, gray(184));
      for (const a of [160, 380]) {
        d.rect(a, 150, 120, 120, gray(110));
      }
      if (show) {
        d.rect(280, 196, 100, 28, gray(110));
      }
    }
  },
  13: (d, { v, show, flip }) => {
    const w = 5 + v * 0.24;
    d.rect(0, 0, 660, 420, flip ? "black" : white);
    if (!show) {
      for (let i = -5; i <= 5; i++) {
        for (let j = -4; j <= 4; j++) {
          d.rect(330 + i * 66 + w / 2, 210 + j * 66 + w / 2, 66 - w, 66 - w, flip ? white : "black");
        }
      }
    } else {
      for (const x of [330, 363]) {
        d.c.beginPath();
        d.c.arc(x, 210, 13, 0, tau);
        d.c.strokeStyle = accent;
        d.c.lineWidth = 2;
        d.c.stroke();
      }
    }
  },
  14: (d, { v, show, flip }) => {
    const w = 40 + v * 5;
    const code = (x: number) => {
      const f = Math.max(0, Math.min(1, (x - 330) / w + 0.5));
      const y = 0.12 + 0.6 * (flip ? f * f * (3 - 2 * f) : f);
      return 255 * (1.055 * y ** (1 / 2.4) - 0.055);
    };
    for (let x = 0; x < 660; x++) {
      d.rect(x, 0, 1.01, 420, gray(code(x)));
    }
    if (show) {
      d.rect(0, 260, 660, 160, white);
      for (let x = 1; x < 660; x++) {
        d.line(x - 1, 445 - code(x - 1) * 0.7, x, 445 - code(x) * 0.7, teal, 3);
      }
      for (const x of [330 - w / 2, 330 + w / 2]) {
        d.line(x, 0, x, 420, accent, 1.5);
      }
    }
  },
  15: (d, { v, show, flip }) => {
    const w = 52 + v * 2;
    for (let j = 0; j < 14; j++) {
      const dark = (j % 2 === 0) !== flip;
      if (!show) {
        d.rect(0, j * 30, 660, 30, gray(dark ? 12 : 244));
      }
      d.rect((dark ? 180 : 480) - w / 2, j * 30, w, 30, gray(128));
    }
  },
  21: (d, { v, show, flip }) => {
    for (const s of [-1, 1]) {
      const hue = s > 0 !== flip ? 210 : 30;
      d.rect(s < 0 ? 0 : 330, 0, 330, 420, show ? gray(202) : `hsl(${hue} ${v}% 53%)`);
      d.dot(330 + s * 165, 210, 72, gray(150));
    }
    if (show) {
      d.line(165, 210, 495, 210, gray(150), 30);
    }
  },
  22: (d, { v, show, flip }) => {
    const w = 3 + v * 0.09;
    const stripe = (i: number) => (i % 2 ? "deeppink" : "deepskyblue");
    if (!show) {
      for (let i = 0; i * w < 420; i++) {
        d.rect(0, i * w, 660, w * 0.62, stripe(i));
      }
    }
    for (let j = 0; j < 6; j++) {
      const x = 120 + (j % 3) * 210,
        y = j < 3 ? 110 : 310;
      d.dot(x, y, 81, "peachpuff");
      if (!show) {
        d.c.save();
        d.c.clip();
        for (let i = (j + Number(flip)) % 2; i * w < 420; i += 2) {
          d.rect(0, i * w, 660, w * 0.62, stripe(i));
        }
        d.c.restore();
      }
    }
  },
  23: (d, { v, show, flip }) => {
    d.rect(0, 0, 660, 420, white);
    for (const s of [-1, 1]) {
      const c = d.c;
      c.beginPath();
      for (let i = 0; i <= 480; i++) {
        const a = (tau * i) / 480,
          r = 146 + 14 * Math.sin(9 * a) + s * (2 + v * 0.12);
        c.lineTo(330 + r * Math.cos(a) * 1.55, 210 + r * Math.sin(a));
      }
      c.closePath();
      c.strokeStyle = (s === 1) !== flip ? "indigo" : "orange";
      c.lineWidth = 4;
      c.stroke();
    }
    if (show) {
      d.line(330, 210, 660, 210, white, 50);
    }
  },
  24: (d, { v, show, flip }) => {
    const crosses = (color: string) => {
      for (let x = 10; x < 680; x += 40) {
        for (let y = 10; y < 440; y += 40) {
          d.line(x - 16, y, x + 16, y, color, 3);
          d.line(x, y - 16, x, y + 16, color, 3);
        }
      }
    };
    d.rect(0, 0, 660, 420, white);
    if (!show) {
      crosses(ink);
    }
    d.c.save();
    d.c.beginPath();
    d.c.arc(330, 210, 55 + v * 1.2, 0, tau);
    d.c.clip();
    d.rect(0, 0, 660, 420, white);
    crosses(flip ? "orangered" : "dodgerblue");
    d.c.restore();
  },
  25: (d, { v, show, flip }) => {
    const c = d.c;
    const tint = (l: number) => (show ? gray(l * 2.55) : `hsl(181 ${v}% ${l}%)`);
    d.rect(0, 0, 660, 420, tint(43));
    c.beginPath();
    c.ellipse(330, 243, 293, 156, 0, 0, tau);
    c.fillStyle = tint(76);
    c.fill();
    for (const [x, y, a] of [
      [207, 196, 0.42],
      [441, 178, -0.46],
      [340, 276, -0.22],
    ] as const) {
      d.at(x, y, a, () => {
        const fruit = new Path2D(flip ? "M-80 -70H80V90H-80Z" : "M0 -80C-152 -115 -83 68 0 111C86 68 148 -115 0 -80Z");
        const g = c.createRadialGradient(-36, -38, 3, 0, 0, 125);
        g.addColorStop(0, gray(156));
        g.addColorStop(1, gray(53));
        c.fillStyle = g;
        c.fill(fruit);
        c.save();
        c.clip(fruit);
        for (let i = -4; i <= 5; i++) {
          for (let j = -4; j <= 4; j++) {
            c.beginPath();
            c.ellipse(j * 24 + (i % 2) * 12, i * 21, 2.6, 5.5, 0.18 * j, 0, tau);
            c.fillStyle = gray(196);
            c.fill();
          }
        }
        c.restore();
        if (!flip) {
          for (let k = -2; k <= 2; k++) {
            d.at(0, -75, k * 1.2, () => d.path("M0 0 Q-27 -24 0 -62 Q25 -24 0 0", tint(24)));
          }
        }
      });
    }
  },
};
