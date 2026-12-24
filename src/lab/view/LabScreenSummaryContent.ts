import { DerivedProperty } from "scenerystack/axon";
import { StringUtils } from "scenerystack/phetcommon";
import { ScreenSummaryContent } from "scenerystack/sim";
import { StringManager } from "../../i18n/StringManager.js";
import { type Activity, apparentAdvance, atIndex, catalog, type Family, type LabModel } from "../model/LabModel.js";

export function describeActivity(family: Family, activity: Activity) {
  const items = StringManager.getInstance().getExperimentsStrings();
  const key = activity.id === catalog[family][0] ? family : `item${activity.id}`;
  const strings = items[key as keyof typeof items];
  const evidenceProperty = new DerivedProperty(
    [strings.resultStringProperty, activity.settingProperty],
    (pattern, v) => {
      switch (activity.id) {
        case 1:
          return StringUtils.fillIn(pattern, { a: 240, b: v });
        case 4:
          return StringUtils.fillIn(pattern, { a: (1200 + v * 16) / 10 });
        case 8:
          return StringUtils.fillIn(pattern, { a: v - 50 });
        case 26:
          return StringUtils.fillIn(pattern, { a: v, b: apparentAdvance(v) });
        case 34:
          return StringUtils.fillIn(pattern, { a: (v - 50) * 0.25 });
        default:
          return pattern;
      }
    },
  );
  return { strings, evidenceProperty };
}
export class LabScreenSummaryContent extends ScreenSummaryContent {
  public constructor(model: LabModel, items: ReturnType<typeof describeActivity>[]) {
    const manager = StringManager.getInstance();
    const details = items.map(
      ({ strings, evidenceProperty }, i) =>
        new DerivedProperty(
          [atIndex(model.activities, i).revealedProperty, evidenceProperty, strings.questionStringProperty],
          (show, result, question) => (show ? result : question),
        ),
    );
    super({
      playAreaContent: DerivedProperty.deriveAny(
        [model.indexProperty, ...items.map((item) => item.strings.titleStringProperty)],
        () => atIndex(items, model.indexProperty.value).strings.titleStringProperty.value,
      ),
      controlAreaContent: DerivedProperty.deriveAny(
        [model.indexProperty, ...items.map((item) => item.strings.settingStringProperty)],
        () => atIndex(items, model.indexProperty.value).strings.settingStringProperty.value,
      ),
      currentDetailsContent: DerivedProperty.deriveAny(
        [model.indexProperty, ...details],
        () => atIndex(details, model.indexProperty.value).value,
      ),
      interactionHintContent: manager.getLabA11yStrings().interactionHintStringProperty,
    });
  }
}
