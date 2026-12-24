# Optical Illusions
## A laboratory for testing what we see

**Proposal • 40 experiments • 4 screens • 10 experiments per screen**

Imagine two lines. You adjust the lower one until it looks as long as the upper one. Press **Check** and the arrowheads disappear. A copy of the lower line slides over the upper one, leaving a small overhang. Now reverse the arrowheads and try again. Does the overhang change ends?

That sequence is the design brief. A learner should be able to make a prediction, test it on the *same* image and change one thing to investigate why the result might differ. A learner who sees equal lines from the beginning has a valid observation too.

**Implementation status.** All 40 experiments are available through four galleries. See [implementation notes](doc/implementation-notes.md) for current behavior. The [experiment specifications](EXPERIMENTS.md) and delivery plan describe the broader design. Randomized matching trials, recorded observations and classroom validation remain future work.

| Screen | Central question | Experiments |
|---|---|---|
| [Geometry](EXPERIMENTS.md#geometry) | Which lengths, angles and shapes match? | 01 Müller-Lyer · 02 Ponzo · 03 Ebbinghaus · 04 Vertical–horizontal · 05 Jastrow · 06 Café Wall · 07 Zöllner · 08 Poggendorff · 09 Hering · 10 Leaning towers |
| [Light and Color](EXPERIMENTS.md#light-and-color) | What values are actually in the image? | 11 Adelson’s checker shadow · 12 Simultaneous brightness contrast · 13 Hermann grid · 14 Mach bands · 15 White’s illusion · 21 Simultaneous chromatic contrast · 22 Munker color assimilation · 23 Watercolor illusion · 24 Neon color spreading · 25 Gray strawberries |
| [Motion and Adaptation](EXPERIMENTS.md#motion-and-adaptation) | How does time change what we perceive? | 26 Wagon-wheel effect · 27 Barber-pole illusion · 28 Breathing square · 29 Motion quartet · 30 Peripheral drift · 31 Negative afterimage · 32 Troxler fading · 33 Waterfall motion aftereffect · 34 Tilt aftereffect · 35 Numerosity adaptation |
| [Depth and Interpretation](EXPERIMENTS.md#depth-and-interpretation) | What other scene could produce this drawing? | 16 Kanizsa triangle · 17 Rubin’s vase · 18 Necker cube · 19 Duck–rabbit · 20 Penrose triangle · 36 Shepard’s tables · 37 Ames room · 38 Ames window · 39 Hollow-mask illusion · 40 Reverspective |

### Audience and teaching goals

Design for a middle-school learner exploring independently, a teacher projecting a demonstration and an introductory psychology or physics class collecting measurements. Keep the first question short. Put geometry, sampling mathematics and competing explanations behind **How it works**.

By the end, a learner should be able to distinguish a drawn quantity from a judgment, perform a controlled comparison, and give an example where two different three-dimensional scenes could produce the same projection. Emphasize the difference between optical projection, digital sampling and perceptual interpretation. A ruler establishes equal lengths. It cannot establish which neural mechanism explains a judgment.

### What the learner does

1. **Choose.** Use the standard sim home screen for families. Within a family, show ten named choices in a two-column gallery with small static previews. Put the selected experiment directly on stage. Provide Previous and Next with a position such as “2 of 10”. No locked progression.
2. **Observe.** Start with an uncluttered image and a neutral question. Keep dimensions, explanatory labels and spoilers hidden. For ambiguous images use a neutral title such as “Shared outline” until the learner requests a hint. Allow immediate access to Check.
3. **Predict or match.** Offer A, B, Same and Unsure where appropriate. For matching, adjust a single dimension with a handle or buttons. Distinguish the default equal-target demonstration from a matching trial with a randomized initial offset. Let learners report Both or Neither for ambiguous figures.
4. **Check.** Preserve the learner’s setting. Add a reversible overlay, superimpose copies, isolate samples, inspect frames or change viewpoint. Label anything added. Provide an instant Before/After toggle even when a transition is available.
5. **Investigate.** Change one context parameter. Repeat with context removed, reversed or rotated. Offer a question that invites a counterexample. Restore original and Reset All must be available without completing a trial.
6. **Explain.** Separate “What you reported”, “What we measured” and “What might explain it”. Include a concise text description of the evidence. Avoid claims about what everyone sees.

### Layout and controls

On a wide screen give the stage about three quarters of the usable width. Put the short question above it and prediction buttons below it. Keep the experiment chooser, up to two primary controls, Check and Restore in a narrow side panel. Collapse additional settings. Keep the stage bounds fixed when controls change. Even small shifts can spoil a comparison.

On a phone, replace the gallery with a labeled selector. Stack the stage, prediction row and controls. Keep Stop visible throughout timed activities. Use a single uniform scale for both axes. For fine patterns reduce the repeat count or offer an enlarged view before individual features become subpixel. Never stretch the stimulus to fill the available space. Recheck landscape, portrait and projector layouts.

### Classroom investigations

- **Five minutes, one projector.** Show 06. Ask students to trace a mortar line in the air. Superimpose a straightedge, then slide the tiles into alignment. Ask which coordinates changed. Repeat with dark mortar.
- **Fifteen minutes, pairs.** Use 01 or 03. Alternate four context-on and four context-off matches, balancing starting values above and below the reference. Swap the adjustable side halfway. Record signed differences. Compare each learner’s two medians and discuss variation without ranking classmates.
- **Twenty minutes, small groups.** Compare 02, 36 and 37. Have each group predict what can be established with a ruler on the screen. Test those predictions, then move the room camera. Ask why projected height and object height require different measurements.
- **Extension.** For 26 predict the first stationary wheel speed from the number of spokes and samples per second. Step through three samples with a single spoke labeled, then remove its label. Discuss what information the label adds.

### Measurement design

Keep free exploration and repeatable trials separate. In a trial, freeze the reference, context and comparison side after the first adjustment. Store the starting value, final value, units, condition, side and random seed in memory. Check ends a trial once. Repeated toggles of the reveal must not duplicate observations. Discard incomplete trials on navigation. Clear the screen’s results on Reset All. No accounts, network requests or persistent participant records.

For length matches report 100 × (adjusted − reference) / reference. A 216-unit match against 200 gives +8%, meaning the learner made the adjustable target longer. Avoid equating the sign to perceived enlargement without identifying which side had context. Use signed vertical displacement for 08, degrees for 34 and counts for 35. Use categorical observations for ambiguous images. Never score a reported percept as incorrect. Show raw observations alongside any summary. Treat these as classroom measurements, with uncontrolled displays and viewing distances.

### Implementation in OpenLyceum

The local SceneryStack project uses four independent instances of a shared Lab screen. The keys are geometry, light, motion and depth. Keep the original experiment IDs for cross-references. Each screen opens directly on its pilot. The gallery opens from All experiments. Retain each activity’s settings when switching. Reset All acts on the current screen.

| Responsibility | Proposed implementation |
|---|---|
| Bootstrap | Keep the template’s brand-first import chain, namespace, localized strings, color profiles, preferences and standard Reset All. Use TypeScript, SceneryStack and Vite. |
| Screen model | Each family owns its selected ID and saved settings. Instantiate only the active experiment’s view. A small typed registry maps IDs to localized metadata, defaults, control ranges, model and view factories, and available evidence tools. |
| Experiment model | Use Axon properties for adjustable quantities and derived properties for computed coordinates. Keep pure geometry, color and timing functions independent of scene nodes. Keep separate models for matching, ambiguous interpretations and timed trials. |
| Stage | Use Scenery paths and Kite shapes for vector scenes. Split background, targets, context, evidence and handles into named layers. Compute bounds from the full design extent. Only the intended layers change on reveal. |
| Raster and depth | Use a cached CanvasNode for dense gratings, image sampling and shaded faces. Start with simple projected meshes and a depth buffer for occlusion. Use a shared camera for 37–40. No external image service or GPU requirement. |
| Evidence | Share rulers, rigid overlays, a sample bridge, profile graph, frame inspector and plan view. Each reads the same underlying stimulus as the visible drawing. Do not infer measurements from a separately redrawn approximation. |
| Lifecycle | Advance only the selected, playing experiment through model step(dt). Pause on lost visibility or screen change. Cancel timed trials if interrupted. Dispose listeners, buffers and input handlers when replacing a scene. |
| Documentation | Record geometry and assumptions in doc/model.md, rendering and device limits in doc/implementation-notes.md, and source attribution with each experiment. Keep a sim-specific AGENTS.md. |

**Rendering contract.** Work in a fixed logical coordinate system. Use identical transforms for targets being compared. Specify gray values as encoded sRGB channel values unless explicitly computing linear light. Report sampled RGB codes separately from relative luminance and perceived brightness. Composite the scene first and sample the stimulus buffer before adding labels or cursors. Use interior sample regions, away from antialiased edges. Pin stimulus colors across UI themes. Provide a neutral surround and a way to hide chrome. Projector mode may change the controls without silently changing an experiment.

**Motion contract.** Keep simulation time independent of monitor refresh. Derive sampled frames from an integer index and known sample interval. Provide Play, Pause, Step, Restart and a static storyboard. Start paused. No autoplaying thumbnails, flashing full fields or forced fixation. Use modest contrast and slow defaults. Give an immediate Stop action that returns to neutral gray. Honor reduced motion for reveals as well as playback. Let learners skip any activity and inspect its construction. Review animated content against WCAG guidance before enabling playback.

**Access.** Supply a screen summary, logical parallel DOM order, keyboard help, keyboard equivalents for all handles and a focus return point after scene replacement. Announce discrete changes and final measurements without narrating every frame. Give a spoiler-free description first, then an explicit description of the revealed geometry. Let a learner compare numeric samples, counts, coordinates or projections even when the visual effect is inaccessible. Never rely on hue alone for control state. Translate names, prompts, explanations, number formats and units. Test long labels and bidirectional layout without automatically mirroring the experimental geometry.

### Delivery plan

| Milestone | Work and dependency | Exit demonstration |
|---|---|---|
| 1. Four playable pilots | 01 Müller-Lyer, 12 simultaneous brightness contrast, 26 wagon wheel and 18 Necker cube. | Adjust a line, isolate gray patches, step sampled rotation and switch cube interpretations. |
| 2. Gallery and matching trials | Add 06, 11, 29 and 16. Build the shared thumbnail chooser, randomized starts, trial records and keyboard controls. | Two choices per screen. Verify pixel sampling and signed match errors. |
| 3. Geometry and light | Finish 02–05, 07–10, 13–15 and 21–25. | 24 experiments. Test patterns on phone and projector. |
| 4. Depth | Add 17, 19–20 and 36–40. | 32 experiments. Verify projection and congruence. |
| 5. Motion and adaptation | Add 27–28 and 30–35 with interruption handling and static alternatives. | 40 experiments. Every timed activity can be stopped immediately. |
| 6. Release review | Review science and credits, test translations, offline operation, assistive technology and performance. Prepare a representative screenshot with an experiment already visible. | All checks below pass. Document remaining display limitations before fleet onboarding. |

### Verification and review

- For each ID, test defaults, range limits and a reproducible random setting. Snapshot target coordinates or samples before and after each evidence toggle. For intentional scene changes compare the invariant in the individual recipe. Test reset twice.
- Render all forty initial and revealed states at desktop and phone sizes, at device pixel ratios 1 and 2. Inspect antialiasing, moiré, cropping and accidental visual cues. Compare rendered pixels as well as model values for equality claims. Check the smallest usable pattern on a real projector.
- Exercise keyboard-only operation, screen reader descriptions, reduced motion, hidden tabs, interrupted trials and repeated switching. Confirm no off-screen animations continue and memory stabilizes. Compare the same simulated timestamps under different frame schedules.
- Pilot with people unfamiliar with each drawing. Record the spontaneous report before naming the effect. If a preset is weak, check viewing scale, contrast, alignment and wording. Keep a no-effect response available. Do not make a particular percept an automated pass condition.
- In the eventual sim repository run lint, type checking, architecture, unused-code checks, unit tests, build, available browser/fuzz scripts and Baton local compliance. Confirm offline assets are bundled. Check all 40 IDs against localized content and evidence tests.

### Research starting points

Use the [University of Glasgow Illusions Index](https://www.illusionsindex.org/i) for examples and competing accounts and [Michael Bach’s Visual Phenomena collection](https://michaelbach.de/ot/) for experimental variations, including [Jastrow’s comparison](https://michaelbach.de/ot/geom-Jastrow/index.html). Consult the [W3C guidance on flashing content](https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html) during motion review. Before release, attach a reviewed reference to each explanation. Draw original stimuli and keep asset provenance. These references are starting points for research, with no permission to reuse artwork assumed.

### Worked implementation • 01 Müller-Lyer

Build this slice before generalizing the controls. On entry, display the equal pair. The student chooses **Try a match**, which starts the adjustable shaft above or below 240 by a seeded offset of 24–60 units. Hide its numeric value visually during matching. Give the keyboard control a meaningful value description and make the exact number available on request. Drag either endpoint, use arrow keys for one unit, or use the larger step buttons for ten. Keep the midpoint stationary. Accept the current match with a single **Check my match** button.

Use a NumberProperty for the adjustable length, BooleanProperties for context and reveal visibility, and a DerivedProperty for the endpoints. Both the shaft and the fins consume those endpoints. Here is the pure TypeScript calculation to test before wiring scene nodes.

```ts
const centerX = 400;
const referenceLength = 240;

function lengthFromHandle( pointerX: number ): number {
  const length = 2 * Math.abs( pointerX - centerX );
  return Math.min( 312, Math.max( 168, Math.round( length ) ) );
}

function compareShafts( length: number ) {
  const difference = length - referenceLength;
  return {
    left: centerX - length / 2,
    right: centerX + length / 2,
    overlayShiftX: ( length - referenceLength ) / 2,
    difference,
    percent: 100 * difference / referenceLength
  };
}
```

Convert pointer coordinates to stage coordinates before calling the function. Constrain each handle to its own side so dragging through the center cannot make the shaft grow again. Route the slider and keyboard through the same bounded length property. Keep full precision in trial records and round only for display.

| Student action | Model and view response | Acceptance example |
|---|---|---|
| Drag right endpoint to x = 532 | Recompute both endpoints and move the attached fins | Shaft runs from 268 to 532, length 264 |
| Press Check my match | Freeze input, record once, hide fins, translate a copy by (+12, −180) | Copy spans 280–544 above the reference at 280–520. Report +24 units or +10% |
| Toggle the original image | Restore fins and remove the copy without touching the recorded length | Repeated toggles still leave one result |
| Select Try without fins | Begin a fresh trial with context off and a balanced start | The old result remains available for comparison |
| Select Reset All | Cancel any drag, clear observations, restore equal shafts and default fins | Both spans are 280–520 and focus returns to the experiment |

**Student follow-up.** “Your lower line ended up 24 units longer. Which way would you adjust it if the arrowheads traded places?” Let the learner predict, reverse the fins and run the comparison. Offer a small results table with condition, starting length, matched length and signed difference. Keep the class discussion focused on whether a repeated pattern appears across trials.
