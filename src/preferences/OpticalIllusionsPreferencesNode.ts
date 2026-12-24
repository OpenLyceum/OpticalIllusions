import { Text } from "scenerystack/scenery";
import { PhetFont } from "scenerystack/scenery-phet";
import { Checkbox } from "scenerystack/sun";
import type { Tandem } from "scenerystack/tandem";
import { OPTICAL_ILLUSIONS_CHECKBOX_OPTIONS } from "../common/OpticalIllusionsControlOptions.js";
import { StringManager } from "../i18n/StringManager.js";
import colors from "../OpticalIllusionsColors.js";
import OpticalIllusionsNamespace from "../OpticalIllusionsNamespace.js";
import type { OpticalIllusionsPreferencesModel } from "./OpticalIllusionsPreferencesModel.js";

export class OpticalIllusionsPreferencesNode extends Checkbox {
  public constructor(preferences: OpticalIllusionsPreferencesModel, tandem: Tandem) {
    const label = StringManager.getInstance().getPreferences().shortTrialsStringProperty;
    super(
      preferences.shortTrialsProperty,
      new Text(label, { font: new PhetFont(17), maxWidth: 380, fill: colors.controlSurfaceTextColorProperty }),
      {
        ...OPTICAL_ILLUSIONS_CHECKBOX_OPTIONS,
        accessibleName: label,
        tandem,
        checkboxColor: colors.controlSurfaceTextColorProperty,
        checkboxColorBackground: colors.controlSurfaceColorProperty,
      },
    );
  }
}
OpticalIllusionsNamespace.register("OpticalIllusionsPreferencesNode", OpticalIllusionsPreferencesNode);
