import { Bounds2 } from "scenerystack/dot";
import { CanvasNode } from "scenerystack/scenery";
import type { Activity } from "../model/LabModel.js";
import { depth } from "./art/Depth.js";
import { Drawing, type Paint, paper, type State } from "./art/Drawing.js";
import { geometry } from "./art/Geometry.js";
import { light } from "./art/Light.js";
import { motion } from "./art/Motion.js";

const paintings: Record<number, Paint> = { ...geometry, ...light, ...motion, ...depth };
export class ExperimentCanvas extends CanvasNode {
  private readonly paintScene: Paint;
  private readonly state: () => State;
  public constructor(activity: Activity, thumbnail = false) {
    super({ canvasBounds: new Bounds2(0, 0, 660, 420) });
    const draw = paintings[activity.id];
    if (!draw) {
      throw new Error(String(activity.id));
    }
    this.paintScene = draw;
    const state = () => ({
      v: activity.settingProperty.value,
      show: activity.revealedProperty.value,
      flip: activity.reversedProperty.value,
      t: activity.timeProperty.value,
      travel: activity.travelProperty.value,
      test: activity.testProperty.value,
    });
    const initial = state();
    this.state = thumbnail ? () => initial : state;
    if (!thumbnail) {
      for (const property of [
        activity.settingProperty,
        activity.revealedProperty,
        activity.reversedProperty,
        activity.timeProperty,
        activity.travelProperty,
        activity.testProperty,
      ]) {
        property.lazyLink(() => this.invalidatePaint());
      }
    }
  }
  public override paintCanvas(c: CanvasRenderingContext2D) {
    c.save();
    c.beginPath();
    c.rect(0, 0, 660, 420);
    c.clip();
    const drawing = new Drawing(c);
    drawing.rect(0, 0, 660, 420, paper);
    this.paintScene(drawing, this.state());
    c.restore();
  }
}
