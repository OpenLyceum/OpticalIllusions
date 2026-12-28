import { describe, expect, it } from "vitest";
import { apparentAdvance, LabModel, pilots } from "../src/lab/model/LabModel.js";

describe("Illusion pilots", () => {
  for (const key of ["geometry", "light", "motion", "depth"] as const) {
    it(`restores ${key} settings and evidence`, () => {
      const lab = new LabModel(key);
      const model = lab.current;
      model.settingProperty.value = pilots[key].range.max;
      model.reversedProperty.value = true;
      model.explainingProperty.value = true;
      model.revealedProperty.value = true;
      model.reset();
      model.reset();
      expect(model.settingProperty.value).toBe(pilots[key].initial);
      expect(model.reversedProperty.value || model.explainingProperty.value || model.revealedProperty.value).toBe(
        false,
      );
      lab.dispose();
    });
  }
  it("distinguishes actual and apparent spoke displacements", () => {
    expect([41, 45, 49].map(apparentAdvance)).toEqual([-4, 0, 4]);
  });
  it("samples eight times a second independently of the rendering clock", () => {
    const lab = new LabModel("motion");
    const model = lab.current;
    model.step(1);
    expect(model.angleProperty.value).toBe(0);
    model.playingProperty.value = true;
    for (let i = 0; i < 60; i++) {
      model.step(1 / 60);
    }
    expect(model.angleProperty.value).toBe(328);
    model.reset();
    expect(model.playingProperty.value).toBe(false);
    model.advance();
    expect(model.angleProperty.value).toBe(41);
    lab.dispose();
  });
});

describe("Complete collection", () => {
  const keys = ["geometry", "light", "motion", "depth"] as const;
  it("assigns every experiment to exactly one screen", () => {
    const ids = keys.flatMap((key) => {
      const lab = new LabModel(key);
      expect(lab.activities).toHaveLength(10);
      const numbers = lab.activities.map((a) => a.id);
      lab.dispose();
      return numbers;
    });
    expect(ids.sort((a, b) => a - b)).toEqual(Array.from({ length: 40 }, (_, i) => i + 1));
  });
  for (const family of keys) {
    it(`preserves individual settings and resets the whole ${family} screen`, () => {
      const lab = new LabModel(family);
      const initial = lab.activities.map((a) => a.settingProperty.value);
      for (let i = 0; i < 10; i++) {
        lab.select(i);
        const a = lab.current;
        a.settingProperty.value = a.settingProperty.range.max;
        a.explainingProperty.value = true;
        a.revealedProperty.value = true;
        if (a.animated || a.timed) {
          a.togglePlay();
        }
        lab.step(0.25);
      }
      lab.select(0);
      for (const a of lab.activities) {
        expect(a.playingProperty.value).toBe(false);
        expect(a.explainingProperty.value).toBe(true);
      }
      lab.galleryProperty.value = true;
      lab.reset();
      lab.reset();
      expect(lab.galleryProperty.value).toBe(false);
      expect(lab.indexProperty.value).toBe(0);
      expect(lab.activities.map((a) => a.settingProperty.value)).toEqual(initial);
      for (const a of lab.activities) {
        expect(a.revealedProperty.value || a.testProperty.value || a.explainingProperty.value).toBe(false);
        expect(a.timeProperty.value).toBe(0);
      }
      lab.dispose();
    });
  }
  it("switches to a stable test field after eight seconds or an early stop", () => {
    const lab = new LabModel("motion");
    for (let i = 5; i < 10; i++) {
      lab.select(i);
      const a = lab.current;
      a.togglePlay();
      for (let frame = 0; frame < 480; frame++) {
        lab.step(1 / 60);
      }
      expect(a.testProperty.value).toBe(true);
      expect(a.playingProperty.value).toBe(false);
      a.togglePlay();
      expect(a.testProperty.value).toBe(false);
      lab.step(0.35);
      a.stop();
      lab.step(1);
      expect(a.timeProperty.value).toBe(0.35);
      expect(a.testProperty.value).toBe(true);
    }
    lab.dispose();
  });
  it("leaves the waterfall where it stopped when the speed or direction changes", () => {
    const lab = new LabModel("motion");
    lab.select(lab.activities.findIndex((activity) => activity.id === 33));
    const waterfall = lab.current;
    waterfall.togglePlay();
    for (let frame = 0; frame < 600; frame++) {
      lab.step(1 / 60);
    }
    const stopped = waterfall.travelProperty.value;
    expect(stopped).toBeCloseTo(8 * (18 + 0.6 * waterfall.settingProperty.value), 6);
    waterfall.settingProperty.value = 90;
    waterfall.reversedProperty.value = true;
    expect(waterfall.travelProperty.value).toBe(stopped);
    lab.dispose();
  });
});
