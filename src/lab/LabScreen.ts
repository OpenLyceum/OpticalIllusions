import type { TReadOnlyProperty } from "scenerystack/axon";
/**
 * LabScreen.ts
 *
 * The top-level Screen component. It wires together the model and view
 * factories and passes screen-level options (name, background color, tandem)
 * to the parent Screen class.
 *
 * Registered in the screens array in src/main.ts. Its home-screen and navigation-bar
 * icons come from createLabIcon(family) in src/lab/LabIcons.ts.
 */
import { type EmptySelfOptions, optionize } from "scenerystack/phet-core";
import type { ScreenOptions } from "scenerystack/sim";
import { Screen } from "scenerystack/sim";
import type { Tandem } from "scenerystack/tandem";
import OpticalIllusionsColors from "../OpticalIllusionsColors.js";
import { createLabIcon } from "./LabIcons.js";
import { type Family, LabModel } from "./model/LabModel.js";
import { LabKeyboardHelpContent } from "./view/LabKeyboardHelpContent.js";
import { LabScreenView } from "./view/LabScreenView.js";

// Require tandem to be explicit — accidental omission would break PhET-iO.
type LabScreenOptions = ScreenOptions & { tandem: Tandem; durationProperty?: TReadOnlyProperty<number> };

export class LabScreen extends Screen<LabModel, LabScreenView> {
  public constructor(family: Family, { durationProperty, ...options }: LabScreenOptions) {
    super(
      // Model factory — called once when the screen is first shown
      () => new LabModel(family, durationProperty),
      // View factory — receives the model instance
      (model) =>
        new LabScreenView(model, {
          tandem: options.tandem.createTandem("view"),
        }),
      optionize<LabScreenOptions, EmptySelfOptions, ScreenOptions>()(
        {
          backgroundColorProperty: OpticalIllusionsColors.backgroundColorProperty,
          createKeyboardHelpNode: () => new LabKeyboardHelpContent(),
          homeScreenIcon: createLabIcon(family),
          navigationBarIcon: createLabIcon(family),
        },
        options,
      ),
    );
  }
}
