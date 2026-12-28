import { DerivedProperty, Multilink, type TReadOnlyProperty } from "scenerystack/axon";
import { Bounds2, Dimension2 } from "scenerystack/dot";
import { StringUtils } from "scenerystack/phetcommon";
import { HBox, Node, Rectangle, RichText, Text, VBox } from "scenerystack/scenery";
import { PhetFont, ResetAllButton } from "scenerystack/scenery-phet";
import { ScreenView, type ScreenViewOptions } from "scenerystack/sim";
import { HSlider, RectangularPushButton } from "scenerystack/sun";
import {
  FLAT_PANEL_PUSH_BUTTON_OPTIONS,
  FLAT_RESET_ALL_BUTTON_OPTIONS,
} from "../../common/OpticalIllusionsButtonOptions.js";
import { OpticalIllusionsPanel } from "../../common/OpticalIllusionsPanel.js";
import { StringManager } from "../../i18n/StringManager.js";
import colors from "../../OpticalIllusionsColors.js";
import { SCREEN_VIEW_MARGIN } from "../../OpticalIllusionsConstants.js";
import { type Activity, atIndex, catalog, type Family, type LabModel } from "../model/LabModel.js";
import { ExperimentCanvas } from "./ExperimentCanvas.js";
import { describeActivity, LabScreenSummaryContent } from "./LabScreenSummaryContent.js";
import { createRotor, createStimulus, paper } from "./Stimulus.js";

class ActivityView extends Node {
  public constructor(
    family: Family,
    model: Activity,
    { strings, evidenceProperty }: ReturnType<typeof describeActivity>,
  ) {
    super();
    const {
      settingProperty: setting,
      revealedProperty: revealed,
      playingProperty: playing,
      explainingProperty: explaining,
    } = model;
    const { controls, values } = StringManager.getInstance().getLabA11yStrings();
    const title = new Text(strings.titleStringProperty, {
      font: new PhetFont({ size: 32, weight: "bold" }),
      fill: colors.accentColorProperty,
      maxWidth: 660,
    });
    const question = new Text(strings.questionStringProperty, {
      font: new PhetFont(22),
      fill: colors.textColorProperty,
      maxWidth: 660,
    });
    // Rotation changes conservative child bounds. Keep the reference frame stationary.
    const stage = new Node({ localBounds: new Bounds2(0, 0, 660, 420) });
    if (model.id !== catalog[family][0]) {
      stage.addChild(new ExperimentCanvas(model));
    } else if (family === "motion") {
      const plain = createRotor(false);
      const marked = createRotor(true);
      stage.children = [new Rectangle(0, 0, 660, 420, 12, 12, { fill: paper }), plain, marked];
      revealed.link((show) => {
        plain.visible = !show;
        marked.visible = show;
      });
      model.angleProperty.link((angle) => {
        plain.rotation = (angle * Math.PI) / 180;
        marked.rotation = plain.rotation;
      });
    } else {
      Multilink.multilink([setting, revealed, model.reversedProperty], (value, show, reverse) => {
        stage.children = [createStimulus(family, value, show, reverse)];
      });
    }
    const result = new Text(evidenceProperty, {
      font: new PhetFont(22),
      fill: colors.accentColorProperty,
      maxWidth: 660,
      visibleProperty: revealed,
    });
    const figure = new VBox({
      children: [title, question, stage, result],
      spacing: 8,
      excludeInvisibleChildrenFromBounds: false,
      left: 30,
      top: 12,
    });
    this.addChild(figure);
    function button(label: TReadOnlyProperty<string>, listener: () => void, primary = false) {
      return new RectangularPushButton({
        ...FLAT_PANEL_PUSH_BUTTON_OPTIONS,
        baseColor: primary ? colors.revealColorProperty : colors.controlSurfaceColorProperty,
        content: new Text(label, {
          font: new PhetFont({ size: 18, weight: "bold" }),
          fill: colors.controlSurfaceTextColorProperty,
          maxWidth: 208,
        }),
        minWidth: 230,
        minHeight: 40,
        accessibleName: label,
        listener,
      });
    }
    // Every other setting is a position along its slider: its physical value would give the answer away.
    const valuePatternProperty =
      model.id === catalog[family][0]
        ? {
            geometry: values.unitsStringProperty,
            light: values.grayLevelsStringProperty,
            motion: values.degreesStringProperty,
            depth: values.unitsStringProperty,
          }[family]
        : values.percentStringProperty;
    const slider = new HSlider(setting, setting.range, {
      trackSize: new Dimension2(204, 5),
      thumbSize: new Dimension2(22, 36),
      constrainValue: Math.round,
      keyboardStep: 1,
      shiftKeyboardStep: 1,
      pageKeyboardStep: 10,
      accessibleName: strings.settingStringProperty,
      pdomCreateAriaValueText: (value: number) => StringUtils.fillIn(valuePatternProperty.value, { value }),
      pdomDependencies: [valuePatternProperty],
    });
    const settingLabel = new Text(strings.settingStringProperty, {
      font: new PhetFont(19),
      fill: colors.textColorProperty,
      maxWidth: 228,
    });
    const action = button(strings.actionStringProperty, () => {
      if (model.animated && model.id !== 38) {
        playing.value = false;
        model.advance();
      } else {
        model.reversedProperty.value = !model.reversedProperty.value;
        revealed.value = model.id === 18;
      }
    });
    const reveal = button(
      new DerivedProperty([revealed, controls.hideStringProperty, controls.revealStringProperty], (show, hide, on) =>
        show ? hide : on,
      ),
      () => {
        if (model.timed) {
          model.stop();
          // Hiding the evidence again leaves the test field up: only Start or Preview shows the adapting image.
          model.testProperty.value ||= !revealed.value;
        }
        revealed.value = !revealed.value;
        if (revealed.value) {
          reveal.addAccessibleContextResponse(evidenceProperty.value);
        }
      },
      true,
    );
    const explain = button(
      new DerivedProperty(
        [explaining, controls.closeStringProperty, controls.explainStringProperty],
        (show, close, on) => (show ? close : on),
      ),
      () => {
        explaining.value = !explaining.value;
        if (explaining.value) {
          explain.addAccessibleContextResponse(strings.explanationStringProperty.value);
        }
      },
    );
    const buttons = [action, reveal, explain];
    if (model.animated || model.timed) {
      const playLabelProperty = new DerivedProperty(
        [
          playing,
          model.timed ? controls.stopStringProperty : controls.pauseStringProperty,
          model.timed ? controls.startStringProperty : controls.playStringProperty,
          model.timeProperty,
          model.durationProperty,
        ],
        (running, pause, play, time, duration) =>
          running && model.timed
            ? `${pause} · ${Math.ceil(duration - time)} s`
            : running
              ? pause
              : model.timed
                ? StringUtils.fillIn(play, { duration })
                : play,
      );
      buttons.unshift(button(playLabelProperty, () => model.togglePlay()));
    }
    if (model.timed) {
      buttons.splice(
        1,
        0,
        button(
          new DerivedProperty(
            [model.testProperty, controls.previewStringProperty, controls.testStringProperty],
            (test, preview, only) => (test ? preview : only),
          ),
          () => {
            const before = model.testProperty.value;
            model.stop();
            model.testProperty.value = !before;
            revealed.value = false;
          },
        ),
      );
    }
    const panel = new OpticalIllusionsPanel(new VBox({ spacing: 11, children: [settingLabel, slider, ...buttons] }), {
      xMargin: 18,
      yMargin: 20,
      centerX: 855,
      top: 68,
    });
    const explanation = new RichText(strings.explanationStringProperty, {
      font: new PhetFont(18),
      fill: colors.textColorProperty,
      lineWrap: 264,
      maxWidth: 270,
      maxHeight: 135,
      visibleProperty: explaining,
      tagName: "p",
      innerContent: strings.explanationStringProperty,
    });
    const sidebar = new VBox({
      children: [panel, explanation],
      spacing: 11,
      centerX: 855,
      top: 30,
      excludeInvisibleChildrenFromBounds: false,
    });
    this.addChild(sidebar);

    this.pdomOrder = [slider, ...buttons, explanation];
  }
}
export class LabScreenView extends ScreenView {
  public constructor(model: LabModel, options: ScreenViewOptions) {
    const items = model.activities.map((activity) => describeActivity(model.family, activity));
    super({ ...options, screenSummaryContent: new LabScreenSummaryContent(model, items) });
    const { controls, responses } = StringManager.getInstance().getLabA11yStrings();
    const views = model.activities.map((activity, i) => new ActivityView(model.family, activity, atIndex(items, i)));
    const gallery = new Node();
    const content = new Node({ children: views });
    function nav(label: TReadOnlyProperty<string>, listener: () => void, width: number) {
      return new RectangularPushButton({
        ...FLAT_PANEL_PUSH_BUTTON_OPTIONS,
        minHeight: 40,
        minWidth: width,
        accessibleName: label,
        listener,
        content: new Text(label, {
          font: new PhetFont(17),
          fill: colors.controlSurfaceTextColorProperty,
          maxWidth: width - 20,
        }),
      });
    }
    const previous = nav(
      controls.previousStringProperty,
      () => model.select((model.indexProperty.value + 9) % 10),
      136,
    );
    const next = nav(controls.nextStringProperty, () => model.select((model.indexProperty.value + 1) % 10), 136);
    const open = nav(
      controls.galleryStringProperty,
      () => {
        model.current.stop();
        model.galleryProperty.value = true;
        atIndex(choices, model.indexProperty.value).focus();
      },
      204,
    );
    const position = new Text(
      new DerivedProperty([model.indexProperty, controls.positionStringProperty], (i, pattern) =>
        StringUtils.fillIn(pattern, { a: i + 1 }),
      ),
      { font: new PhetFont(18), fill: colors.textColorProperty },
    );
    const row = new HBox({ children: [open, previous, position, next], spacing: 18, centerX: 360, centerY: 587 });
    content.addChild(row);
    const choices = model.activities.map((activity, i) => {
      const preview =
        i === 0 ? createStimulus(model.family, activity.settingProperty.value) : new ExperimentCanvas(activity, true);
      preview.setScaleMagnitude(0.17);
      const label = atIndex(items, i).strings.titleStringProperty;
      const choice = new RectangularPushButton({
        ...FLAT_PANEL_PUSH_BUTTON_OPTIONS,
        accessibleName: label,
        content: new HBox({
          children: [
            preview,
            new Text(label, { font: new PhetFont(21), maxWidth: 274, fill: colors.controlSurfaceTextColorProperty }),
          ],
          spacing: 18,
        }),
        minWidth: 448,
        minHeight: 92,
        centerX: 276 + 472 * (i % 2),
        centerY: 109 + 100 * Math.floor(i / 2),
        listener: () => {
          model.select(i);
          open.focus();
        },
      });
      gallery.addChild(choice);
      return choice;
    });
    gallery.addChild(
      new Text(controls.chooseStringProperty, {
        font: new PhetFont(28),
        fill: colors.accentColorProperty,
        centerX: 512,
        top: 14,
      }),
    );
    this.addChild(content);
    this.addChild(gallery);
    model.indexProperty.link((index) => {
      views.forEach((view, i) => {
        view.visible = i === index;
      });
    });
    model.galleryProperty.link((show) => {
      gallery.visible = show;
      content.visible = !show;
    });
    this.visibleProperty.link((on) => {
      if (!on) {
        model.current.stop();
      }
    });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        model.current.stop();
      }
    });
    const reset = new ResetAllButton({
      ...FLAT_RESET_ALL_BUTTON_OPTIONS,
      accessibleHelpText: controls.resetAllHelpStringProperty,
      accessibleContextResponse: responses.resetAllStringProperty,
      listener: () => {
        this.interruptSubtreeInput();
        model.reset();
      },
      right: this.layoutBounds.maxX - SCREEN_VIEW_MARGIN,
      bottom: this.layoutBounds.maxY - SCREEN_VIEW_MARGIN,
    });
    this.addChild(reset);
    content.pdomOrder = [open, previous, next, ...views];
    gallery.pdomOrder = choices;
    this.addChild(new Node({ pdomOrder: [content, gallery, reset] }));
  }
}
