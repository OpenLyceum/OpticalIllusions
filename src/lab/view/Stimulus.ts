import { Shape } from "scenerystack/kite";
import { Circle, Line, Node, Path, Rectangle } from "scenerystack/scenery";
import { stimulusPalette } from "../../OpticalIllusionsColors.js";
import { type Family, spokePitch } from "../model/LabModel.js";
export const { paper } = stimulusPalette;
const { ink, accent, teal } = stimulusPalette;
function gray(code: number) {
  return `rgb(${code},${code},${code})`;
}

export function createStimulus(family: Family, value: number, reveal = false, reverse = false) {
  const scene = new Node({ children: [new Rectangle(0, 0, 660, 420, 12, 12, { fill: paper })] });
  function line(x: number, y: number, u: number, v: number, stroke = ink, lineWidth = 5) {
    scene.addChild(new Line(x, y, u, v, { stroke, lineWidth, lineCap: "round" }));
  }
  function geometry() {
    for (const [length, y, orientation] of [
      [240, 115, 1],
      [value, 305, -1],
    ] as const) {
      const left = reveal ? 210 : 330 - length / 2;
      line(left, y, left + length, y);
      if (!reveal) {
        for (const side of [-1, 1]) {
          const x = 330 + (side * length) / 2;
          const dx = side * orientation * (reverse ? -1 : 1) * 52;
          line(x, y, x + dx, y - 32);
          line(x, y, x + dx, y + 32);
        }
      }
    }
    if (reveal) {
      for (const x of [210, 450]) {
        line(x, 86, x, 336, teal, 2);
      }
      line(210 + value, 286, 210 + value, 324, accent, 5);
    }
  }
  function light() {
    for (const side of [-1, 1]) {
      const offset = side * value * (reverse ? -1 : 1);
      scene.addChild(new Rectangle(side === -1 ? 0 : 330, 0, 330, 420, { fill: gray(reveal ? 192 : 128 + offset) }));
      scene.addChild(new Rectangle(330 + side * 165 - 63, 147, 126, 126, { fill: gray(128) }));
    }
    if (reveal) {
      scene.addChild(new Rectangle(165, 194, 330, 32, { fill: gray(128) }));
    }
  }
  function motion() {
    scene.addChild(createRotor(reveal));
  }
  function depth() {
    const dx = value,
      dy = -value * 0.72;
    const x = 218 - dx / 2,
      y = 98 - dy / 2;
    // Draw the far face first. An opaque near face occludes the two crossing edges.
    const faces = [
      { a: x + dx, b: y + dy },
      { a: x, b: y },
    ];
    if (reverse) {
      faces.reverse();
    }
    for (const i of [0, 224]) {
      for (const j of [0, 224]) {
        line(x + i, y + j, x + i + dx, y + j + dy);
      }
    }
    for (const [index, { a, b }] of faces.entries()) {
      const near = index === 1;
      scene.addChild(
        new Path(Shape.rectangle(a, b, 224, 224), {
          stroke: near && reveal ? teal : ink,
          lineWidth: 5,
          fill: near && reveal ? stimulusPalette.face : null,
        }),
      );
    }
  }
  const draw = { geometry, light, motion, depth };
  draw[family]();
  return scene;
}

export function createRotor(marked: boolean) {
  const rotor = new Node({ x: 330, y: 210 });
  rotor.addChild(new Circle(164, { stroke: ink, lineWidth: 11 }));
  for (let i = 0; i < 8; i++) {
    const radians = (i * spokePitch * Math.PI) / 180;
    rotor.addChild(
      new Line(0, 0, 160 * Math.sin(radians), -160 * Math.cos(radians), {
        stroke: marked && i === 0 ? accent : ink,
        lineWidth: 10,
      }),
    );
  }
  rotor.addChild(new Circle(19, { fill: teal }));
  return rotor;
}
