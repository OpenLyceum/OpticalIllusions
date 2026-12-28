import { stimulusPalette } from "../../../OpticalIllusionsColors.js";
export const { ink, accent, teal, paper, shadow, patch } = stimulusPalette;
export const tau = 2 * Math.PI;
export const gray = (v: number) => `rgb(${v},${v},${v})`;
export type Context = CanvasRenderingContext2D;
export type Point = [number, number];
export type State = { v: number; show: boolean; flip: boolean; t: number; travel: number; test: boolean };
export type Paint = (d: Drawing, s: State) => void;
export class Drawing {
  public readonly c: Context;
  public constructor(c: Context) {
    this.c = c;
  }
  public rect(x: number, y: number, w: number, h: number, color: string | CanvasGradient) {
    this.c.fillStyle = color;
    this.c.fillRect(x, y, w, h);
  }
  public dot(x: number, y: number, r: number, color: string | CanvasGradient) {
    const c = this.c;
    c.beginPath();
    c.arc(x, y, r, 0, tau);
    c.fillStyle = color;
    c.fill();
  }
  public line(x: number, y: number, u: number, v: number, color = ink, width = 4) {
    const c = this.c;
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(u, v);
    c.lineWidth = width;
    c.strokeStyle = color;
    c.stroke();
  }
  public poly(points: Point[], fill: string, stroke?: string, width = 2) {
    const c = this.c;
    c.beginPath();
    for (const [x, y] of points) {
      c.lineTo(x, y);
    }
    c.closePath();
    c.fillStyle = fill;
    c.fill();
    if (stroke) {
      c.strokeStyle = stroke;
      c.lineWidth = width;
      c.stroke();
    }
  }
  public at(x: number, y: number, rotation: number, draw: () => void) {
    const c = this.c;
    c.save();
    c.translate(x, y);
    c.rotate(rotation);
    draw();
    c.restore();
  }
  public path(path: string, color: string, stroke?: string, width = 3) {
    const shape = new Path2D(path);
    this.c.fillStyle = color;
    this.c.fill(shape);
    if (stroke) {
      this.c.strokeStyle = stroke;
      this.c.lineWidth = width;
      this.c.stroke(shape);
    }
  }
}
