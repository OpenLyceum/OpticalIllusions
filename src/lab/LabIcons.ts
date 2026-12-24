import { ScreenIcon } from "scenerystack/sim";
import { type Family, pilots } from "./model/LabModel.js";
import { createStimulus, paper } from "./view/Stimulus.js";
export function createLabIcon(family: Family) {
  return new ScreenIcon(createStimulus(family, pilots[family].initial), {
    maxIconWidthProportion: 1,
    maxIconHeightProportion: 1,
    fill: paper,
  });
}
