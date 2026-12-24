# Implementation notes — Optical Illusions

Developer-facing architecture notes for `optical-illusions`.

## Architecture

Four LabScreen instances share the code in `src/lab/` and own independent models.

- Models own state and `step` / `reset`; views observe Properties and never integrate physics.
- Colors live in `src/OpticalIllusionsColors.ts`; strings in `src/i18n/` via `StringManager`.
- The Simulation tab in Preferences sets the exposure duration for all five adaptation activities. Changing it stops an active exposure.

## Key design decisions

Each screen owns ten Activity instances. The catalog in `src/lab/model/LabModel.ts` uses the numbers in [the experiment specifications](../EXPERIMENTS.md). Each screen opens with its original pilot. Those four stimuli use Scenery primitives, which also supply the home-screen icons. The remaining 36 scenes use CanvasNode with a fixed 660 × 420 drawing area. The gallery uses the same drawing functions with their initial values. The thumbnails never play.

Only the selected activity advances. Switching screens, opening the gallery or hiding the tab stops playback. A stopped adaptation trial presents the test image. Test only skips the exposure. All state stays in memory. Each slider has keyboard input and each activity has a localized question, result and explanation.

The gallery and activity views share the lifetime of the screen. During interaction the canvas redraws when its observed state changes. The hollow mask caches its height field. The reversal and room scenes use direct projections and explanatory plan diagrams. They do not require WebGL.

## Testing

Run `npm test` for timing, navigation, catalog coverage, reset and disposal. Run `npx playwright test tests/browser/collection.spec.ts` for keyboard traversal of the collection and a rendered comparison of the checker-shadow samples. Run `npm run test:fuzz:quick` to exercise keyboard and pointer handling. Review the [model predictions](model.md) alongside the diagrams. The experiment specifications include possible classroom extensions beyond the implemented controls.
