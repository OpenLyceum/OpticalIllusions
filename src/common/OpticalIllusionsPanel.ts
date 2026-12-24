/**
 * OpticalIllusionsPanel.ts
 *
 * A pre-themed Panel that automatically uses OpticalIllusionsColors for background and
 * border. Use this for all control panels and info boxes in the sim so that
 * default / projector mode switching is handled automatically.
 *
 * ── Basic usage ───────────────────────────────────────────────────────────────
 *
 *   import { OpticalIllusionsPanel } from "../../common/OpticalIllusionsPanel.js";
 *   import { VBox, Text } from "scenerystack/scenery";
 *
 *   const content = new VBox({
 *     children: [ new Text("label"), slider ],
 *     spacing: 8,
 *   });
 *   const panel = new OpticalIllusionsPanel(content);
 *
 * ── Overriding defaults ───────────────────────────────────────────────────────
 *
 *   // Wider margins, sharper corners, custom stroke
 *   const panel = new OpticalIllusionsPanel(content, { xMargin: 20, cornerRadius: 0 });
 *
 *   // Transparent background (decorative border only)
 *   const panel = new OpticalIllusionsPanel(content, { fill: "transparent" });
 */

import { type EmptySelfOptions, optionize } from "scenerystack/phet-core";
import type { Node } from "scenerystack/scenery";
import { Panel, type PanelOptions } from "scenerystack/sun";
import OpticalIllusionsColors from "../OpticalIllusionsColors.js";
import { PANEL_CORNER_RADIUS } from "../OpticalIllusionsConstants.js";

/** @public */
export type OpticalIllusionsPanelOptions = PanelOptions;

/** Pre-themed Panel wrapper for control panels and info boxes. @public */
export class OpticalIllusionsPanel extends Panel {
  public constructor(content: Node, providedOptions?: OpticalIllusionsPanelOptions) {
    const options = optionize<OpticalIllusionsPanelOptions, EmptySelfOptions, PanelOptions>()(
      {
        fill: OpticalIllusionsColors.panelBackgroundColorProperty,
        stroke: OpticalIllusionsColors.panelBorderColorProperty,
        cornerRadius: PANEL_CORNER_RADIUS,
        xMargin: 12,
        yMargin: 10,
      },
      providedOptions,
    );
    super(content, options);
  }
}
