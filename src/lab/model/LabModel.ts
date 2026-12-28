import { BooleanProperty, NumberProperty, type TReadOnlyProperty } from "scenerystack/axon";
import { Range } from "scenerystack/dot";
import type { TModel } from "scenerystack/joist";

// Retain the original experiment numbers, including those moved between families.
export const catalog = {
  geometry: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
  light: [12, 11, 13, 14, 15, 21, 22, 23, 24, 25],
  motion: [26, 27, 28, 29, 30, 31, 32, 33, 34, 35],
  depth: [18, 16, 17, 19, 20, 36, 37, 38, 39, 40],
} as const;
export type Family = keyof typeof catalog;
export type Experiment = (typeof catalog)[Family][number];
export const pilots = {
  geometry: { initial: 240, range: new Range(168, 312) },
  light: { initial: 88, range: new Range(0, 112) },
  motion: { initial: 41, range: new Range(30, 60) },
  depth: { initial: 92, range: new Range(40, 145) },
};
export const spokePitch = 45;
export function apparentAdvance(degrees: number) {
  return degrees - spokePitch;
}

const defaults: Partial<Record<Experiment, number>> = {
  2: 90,
  4: 50,
  5: 72,
  8: 66,
  10: 74,
  11: 70,
  16: 0,
  20: 0,
  21: 90,
  23: 0,
  24: 62,
  25: 98,
  27: 10,
  28: 36,
  29: 45,
  31: 75,
  34: 50,
  37: 50,
  38: 9,
  39: 46,
  40: 50,
};

export class Activity {
  public readonly id: Experiment;
  public readonly settingProperty: NumberProperty;
  public readonly revealedProperty = new BooleanProperty(false);
  public readonly reversedProperty = new BooleanProperty(false);
  public readonly explainingProperty = new BooleanProperty(false);
  public readonly playingProperty = new BooleanProperty(false);
  public readonly angleProperty = new NumberProperty(0);
  public readonly timeProperty = new NumberProperty(0);
  /** How far the waterfall texture has moved down, in drawing units. */
  public readonly travelProperty = new NumberProperty(0);
  public readonly testProperty = new BooleanProperty(false);
  public readonly timed: boolean;
  public readonly animated: boolean;
  public readonly durationProperty = new NumberProperty(8);
  private elapsed = 0;
  public constructor(id: Experiment, family: Family) {
    this.id = id;
    this.timed = id >= 31 && id <= 35;
    this.animated = (id >= 26 && id <= 29) || id === 38;
    const spec = id === catalog[family][0] ? pilots[family] : { initial: defaults[id] ?? 50, range: new Range(0, 100) };
    this.settingProperty = new NumberProperty(spec.initial, { range: spec.range, numberType: "Integer" });
  }
  public advance(samples = 1) {
    if (this.id === 26) {
      this.angleProperty.value = (this.angleProperty.value + samples * this.settingProperty.value) % 360;
    } else if (this.id === 38 || this.id === 28) {
      this.settingProperty.value = (this.settingProperty.value + samples) % 100;
    } else {
      this.timeProperty.value += samples * (this.id === 29 ? 0.55 : 0.125);
    }
  }
  public stop() {
    if (this.timed && this.playingProperty.value) {
      this.testProperty.value = true;
    }
    this.playingProperty.value = false;
  }
  public togglePlay() {
    if (this.playingProperty.value) {
      this.stop();
      return;
    }
    if (this.timed) {
      this.timeProperty.reset();
      this.revealedProperty.reset();
      this.testProperty.reset();
    }
    this.playingProperty.value = true;
  }
  public step(dt: number) {
    if (!this.playingProperty.value) {
      return;
    }
    if (this.timed) {
      const before = this.timeProperty.value;
      this.timeProperty.value = Math.min(this.durationProperty.value, before + dt);
      if (this.id === 33) {
        // Summed as it goes, so changing the speed or direction afterwards leaves the texture where it stopped.
        const speed = (18 + 0.6 * this.settingProperty.value) * (this.reversedProperty.value ? -1 : 1);
        this.travelProperty.value += speed * (this.timeProperty.value - before);
      }
      if (this.timeProperty.value >= this.durationProperty.value - 1e-9) {
        this.stop();
      }
      return;
    }
    if (this.id === 27 || this.id === 29) {
      this.timeProperty.value += dt;
      return;
    }
    this.elapsed += dt * (this.id === 26 ? 8 : 12);
    const samples = Math.floor(this.elapsed + 1e-10);
    this.elapsed -= samples;
    if (samples > 0) {
      this.advance(samples);
    }
  }
  private get state() {
    return [
      this.settingProperty,
      this.angleProperty,
      this.revealedProperty,
      this.reversedProperty,
      this.explainingProperty,
      this.playingProperty,
      this.timeProperty,
      this.travelProperty,
      this.testProperty,
    ];
  }
  public reset() {
    this.elapsed = 0;
    for (const property of this.state) {
      property.reset();
    }
  }
  public dispose() {
    this.durationProperty.dispose();
    for (const property of this.state) {
      property.dispose();
    }
  }
}
export function atIndex<T>(list: readonly T[], index: number): T {
  const entry = list[index];
  if (entry === undefined) {
    throw new RangeError(String(index));
  }
  return entry;
}
export class LabModel implements TModel {
  public readonly family: Family;
  public readonly activities: Activity[];
  public readonly indexProperty = new NumberProperty(0, { range: new Range(0, 9), numberType: "Integer" });
  public readonly galleryProperty = new BooleanProperty(false);
  private readonly detachDuration: () => void;
  public constructor(family: Family, durationProperty?: TReadOnlyProperty<number>) {
    this.family = family;
    this.activities = catalog[family].map((id) => new Activity(id, family));
    const changeDuration = (seconds: number) => {
      for (const a of this.activities) {
        if (a.timed) {
          a.stop();
          a.durationProperty.value = seconds;
        }
      }
    };
    durationProperty?.link(changeDuration);
    this.detachDuration = () => durationProperty?.unlink(changeDuration);
  }
  public get current() {
    return atIndex(this.activities, this.indexProperty.value);
  }
  public select(index: number) {
    this.current.stop();
    this.indexProperty.value = index;
    this.galleryProperty.value = false;
  }
  public step(dt: number) {
    if (!this.galleryProperty.value) {
      this.current.step(dt);
    }
  }
  public reset() {
    for (const activity of this.activities) {
      activity.reset();
    }
    this.select(0);
  }
  public dispose() {
    for (const activity of this.activities) {
      activity.dispose();
    }
    this.detachDuration();
    this.indexProperty.dispose();
    this.galleryProperty.dispose();
  }
}
