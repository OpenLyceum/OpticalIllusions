import { BooleanProperty, DerivedProperty } from "scenerystack/axon";
import type { Tandem } from "scenerystack/tandem";
import OpticalIllusionsNamespace from "../OpticalIllusionsNamespace.js";
import "./opticalIllusionsQueryParameters.js";

export class OpticalIllusionsPreferencesModel {
  public readonly shortTrialsProperty: BooleanProperty;
  public readonly durationProperty;
  public constructor(tandem: Tandem) {
    this.shortTrialsProperty = new BooleanProperty(false, { tandem: tandem.createTandem("shortTrialsProperty") });
    this.durationProperty = new DerivedProperty([this.shortTrialsProperty], (short) => (short ? 5 : 8));
  }
  public reset() {
    this.shortTrialsProperty.reset();
  }
}
OpticalIllusionsNamespace.register("OpticalIllusionsPreferencesModel", OpticalIllusionsPreferencesModel);
