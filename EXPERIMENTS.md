# Optical Illusions • Experiment specifications

[Return to the development plan](PLAN.md)

Each recipe starts with the learner’s question. **Build** gives a prototype stimulus and a manipulation. **Check** describes the learner’s evidence and a test for the developer. Values are starting points for piloting, in a nominal 800 × 500 stage with positive y downward. Angles are in degrees. Gray codes run from 0 to 255. Keep the answer out of the initial prompt.

## Geometry

### 01 · Müller-Lyer
*Can you make the two shafts look equally long?*

**Build.** Draw horizontal shafts centered at x = 400 on rows 160 and 340. Start both at length 240. Add two 48-unit fins per endpoint at ±30° to the shaft axis, pointing toward the center on one row and away on the other. Let the learner reverse the fins, vary their length from 0 to 72 or match the lower shaft over 168–312.

**Check.** Fade the fins and translate a copy of the lower shaft to align left endpoints. Mark any overhang and display the signed percentage. Test that fin angle and length never move a shaft endpoint. Measure shafts only.

### 02 · Ponzo
*Which bar would span more of a ruler?*

**Build.** Run two rails from (90,460) and (710,460) toward (400,−140). Place equal 144-unit bars at y = 100 and 350. Add ties at progressively smaller intervals toward the top. Adjust convergence continuously to parallel rails and switch ties independently.

**Check.** Extend vertical guides through the bar ends, then hide the track. Verify both bars span x = 328–472 throughout. Discuss how a distance interpretation can change apparent size.

### 03 · Ebbinghaus
*Which orange disk looks larger?*

**Build.** Place two radius-36 targets at (205,250) and (595,250). Surround one with eight radius-13 disks and the other with six radius-48 disks. Set ring radius to target radius + neighbor radius + gap, initially 14. Swap surrounds. Offer a fixed-six mode to isolate neighbor size.

**Check.** Remove neighbors and bring the centers together. Show diameter and gap separately. Check pairwise neighbor clearance at every allowed setting and keep the edge gap constant when neighbor size changes.

### 04 · Vertical–horizontal
*How long should the upright be to match the base?*

**Build.** Draw an inverted T with a 220-unit base and equal upright. Move the junction from midpoint to endpoint to make an L. Adjust upright length from 150 to 290 and rotate the entire drawing a quarter turn.

**Check.** Pivot a copy of the upright onto the base and align ends. Compare matches for T and L to investigate bisection separately from orientation. Verify rotation preserves each Euclidean length.

### 05 · Jastrow
*Would one curved strip cover the other?*

**Build.** Cut an annular sector with radii 260 and 340, spanning 80° symmetrically about the upward direction. Duplicate it below, aligning the two leftmost tips along a sloping line so the long edge of one sits next to the short edge of the other. Adjust horizontal offset and gap while preventing overlap.

**Check.** Drag or snap one strip over the other with translation alone. Mark corresponding corners. Verify identical local path coordinates and exact coincidence after snapping. Compare with a side-by-side layout.

### 06 · Café Wall
*Does the mortar rise or fall as you look across a row?*

**Build.** Tile alternating gray 20 and 235 squares of side 48. Offset every other row by 24. Separate rows with four-unit gray 125 mortar. Clip a padded grid to the stage. Slide the offset from 0 to 48 and adjust mortar tone and thickness.

**Check.** Place a horizontal straightedge through a chosen mortar band. Hide tiles without moving the band. Verify zero slope and identical thickness across the crop. Check the fine pattern after raster scaling.

### 07 · Zöllner
*Which long lines would meet if extended?*

**Build.** Draw seven parallel 340-unit lines 74 units apart. Add short diagonal strokes at regular intervals, reversing their inclination on alternating lines. Vary crossing angle from 15° to 75° and rotate the whole group.

**Check.** Remove cross strokes and show perpendicular spacing at both ends. Test that all long-line direction vectors remain parallel and their normal separation stays constant.

### 08 · Poggendorff
*Where will the diagonal emerge from behind the panel?*

**Build.** Hide a line of slope −0.55 behind a vertical panel from x = 330 to 470. Let the learner slide the visible right segment vertically. Change panel width or line slope while keeping both segments parallel.

**Check.** Make the panel transparent and extend the left line as a guide. At default width the true exit is 77 units above the entry. Compute error as chosen exit y minus predicted exit y. Check the zero-width limit.

### 09 · Hering
*Are the red lines bowed near the center?*

**Build.** Behind two vertical lines at x = 320 and 480, draw a fan of fine rays through (400,250) every 5°. Vary ray density, move the origin or mask the center. Keep test lines above the fan.

**Check.** Sweep a vertical straightedge along each line and turn off the rays. Sample x at the top, middle and bottom. All three values must agree for each line.

### 10 · Leaning towers
*Do these towers lean away from each other?*

**Build.** Draw one original upward-looking tower with strongly converging masonry edges, a tilted axis and a small patch of sky. Display two identical clipped copies side by side. Change their separation and perspective strength together.

**Check.** Superimpose the two crops and show their projected axes. A pixel difference view should be empty at integer alignment. Offer a mirrored second image as an explicitly labeled changed condition, with the equality claim removed.

## Light and Color

### 11 · Adelson’s checker shadow
*Which marked square has the lighter center?*

**Build.** Project an 8 × 8 checkerboard as a parallelogram. Place a cylinder near one corner and cast a soft diagonal shadow across a light tile B. Choose a dark tile A outside it. Start with lit codes 110 and 210. In linear light multiply the shadow interior by linear(110)/linear(210), where linear decodes an sRGB gray code. Keep B fully within the umbra and both labels outside sample regions.

**Check.** Read the final buffer at both centers. Join the samples with a uniform gray bridge, then mask everything else. Require equal interior codes within one level. Allow shadow movement in Explore and update the measured values whenever equality breaks. Never simply paint B to force the result.

### 12 · Simultaneous brightness contrast
*Do the center patches match?*

**Build.** Place identical 96-unit gray 128 squares on two large fields of gray 40 and 216. Use a single slider to move the surrounds toward their common midpoint. Allow the learner to adjust one target in a separate trial.

**Check.** Slide both patches onto a uniform surround. Show the two gray codes. Verify changes in the background never change the opaque interior samples. Compare this local surround with the shadow scene.

### 13 · Hermann grid
*Do the intersections look different when you look directly at them?*

**Build.** Make a field of dark squares with continuous light streets. Start at pitch 64 and street width 12. Offer wider streets, reversed polarity and a movable fixation guide beside an intersection. Invite a glance between intersections.

**Check.** Sample a crossing and a straight street. Isolate them in equal apertures. Verify matching codes and the absence of painted spots. Explain that the reported effect may vary with viewing scale and gaze.

### 14 · Mach bands
*Where do you see bright or dark ridges?*

**Build.** Make a dark plateau, a linear-light ramp and a light plateau. Begin with relative luminances 0.12 and 0.72 and a 200-unit ramp. Adjust width and optionally round the two changes of slope with a monotone smoothstep.

**Check.** Show a synchronized horizontal luminance profile and cursor. Mark the slope changes. Verify the ramp never overshoots either plateau and the displayed samples are monotone after quantization. Distinguish perceived bands from display banding.

### 15 · White’s illusion
*Which group of gray bars looks lighter?*

**Build.** Draw horizontal alternating dark and light stripes 24 units high. In the left column replace a 120-unit section of each dark stripe with gray 128. In the right column replace sections of light stripes with the same gray. Change segment width and stripe height.

**Check.** Mask everything but the gray pieces, then align them. Verify equal interior values. Compare with 12 and ask whether counting the light and dark edges touching a patch predicts both judgments.

### 21 · Simultaneous chromatic contrast
*What tint would you give a comparison patch to match the center?*

**Build.** Center two identical neutral patches on muted orange and blue fields. Offer a hue wheel that rotates the surrounds together while keeping them opposed. For a matching trial place an adjustable patch on neutral gray and offer two labeled opponent-color sliders.

**Check.** Remove the colored surrounds and inspect the three RGB triplets. Show the learner’s adjustment beside the unchanged originals. Test the neutral setting and constrain the palette to in-gamut values. Describe the surround colors by name as well as swatch.

### 22 · Munker color assimilation
*How many colors of disks are there beneath the stripes?*

**Build.** Scatter six identical peach disks behind alternating cyan and magenta horizontal lines. At one group of disks let cyan lines pass in front and magenta behind. Reverse the order for the second group. Let students change stripe spacing and swap which set crosses each group.

**Check.** Pull the foreground lines aside and sample exposed disk interiors. Verify all disks share one fill. Demonstrate why averaging an entire striped region gives a different answer from sampling the disk alone.

### 23 · Watercolor illusion
*How far into the enclosed area does the color seem to extend?*

**Build.** Trace a gently wavy closed boundary with a dark violet outer contour and a thin orange inner contour on white. Generate both from offsets of one smooth curve. Let students reverse their order, separate them by a small gap or open the loop.

**Check.** Allow a movable sampling window to travel from the edge to the center. Display a magnified cross section. Verify the interior away from the contours is identical to the exterior background. Prevent offset curves from crossing at sharp bends.

### 24 · Neon color spreading
*Do you see a transparent colored shape over the pattern?*

**Build.** Arrange a regular array of dark plus signs on white. Split each stroke where it crosses an invisible circular boundary. Color only the interior pieces blue. Allow the student to drag the boundary and vary its radius or disrupt alignment by shifting the blue pieces.

**Check.** Zoom into the spaces between strokes. Show the clipping circle as a dashed guide, then hide the dark pieces. Verify the intervening white pixels remain untouched and no translucent disk was drawn.

### 25 · Gray strawberries
*Which part of this fruit contains the most red?*

**Build.** Draw an original textured fruit scene with strawberry seeds, leaves, a neutral plate and recognizably shaped berries. Map berry highlights and shadows to neutral grays and shift the rest of the scene toward cyan. Let the learner vary the cast on the surroundings while holding the berries fixed.

**Check.** Isolate a berry crop on neutral gray and inspect its channels. Verify R = G = B in the designated interior mask before resampling. Compare with an unfamiliar scrambled silhouette using the same palette. Pilot recognition and perceived color separately.

## Motion and Adaptation

Start motion paused. Provide frame stepping for sampled motion and static alternatives for timed trials. For 31–35 offer a test-only baseline, a visible countdown, Skip and immediate Stop. Never require prolonged fixation.

### 26 · Wagon-wheel effect
*Can a forward-turning wheel appear to turn backward?*

**Build.** Draw N identical spokes, initially 8. Show discrete samples at f = 8 per simulated second. Set rotation r initially to 0.9 revolutions per simulated second. Let students tune r across 1.0, step samples and add a marker to a single spoke. Allow slow playback independent of simulated sample rate.

**Check.** Compare physical advance 360r/f with the nearest equivalent advance modulo 360/N. At 0.9 the advances are +40.5° and −4.5°. At 1.0 the unmarked samples coincide. Verify both cases and label half-pitch ties ambiguous. Use a low-contrast thin wheel without full-field brightness modulation.

### 27 · Barber-pole illusion
*Which way do the stripes travel inside the opening?*

**Build.** Translate long 45° stripes horizontally behind a tall rounded rectangular aperture. Set initial stripe pitch to 48 and speed to 24 units per second. Let students draw a perceived direction arrow, change the aperture from tall to wide and try a circular opening.

**Check.** Remove the mask and reveal tracked dots attached to the underlying sheet. Compare physical translation, edge-normal motion and the intersections traveling along the aperture boundary. Test that aperture changes never alter sheet velocity.

### 28 · Breathing square
*Does the square grow as it turns?*

**Build.** Rotate a solid square of side 220 about its center behind an opaque stationary cross whose arms hide portions of its edges. Let the student scrub 0–90°, vary arm width and mark where the square seems largest. Start with arms about 85 units wide and pilot the occlusion.

**Check.** Fade the cross and attach a ruler to one side. Graph side length against angle alongside the changing axis-aligned bounding width. Verify all four sides stay 220 while the bounding width reaches 220√2 at 45°.

### 29 · Motion quartet
*Which dots seem to trade places?*

**Build.** Place four possible dot sites at rectangle corners. Show only the upper-left and lower-right pair in frame A and the other diagonal in B. Alternate gently at about 500 ms per frame with small muted dots. Change the rectangle aspect ratio from 0.5 to 2. Ask students to connect corresponding dots.

**Check.** Display A and B side by side and draw both possible pairings. Compute horizontal and vertical travel distances. Verify equal distances for a square and exactly two dots per frame. Explain that the frames contain no persistent dot identities.

### 30 · Peripheral drift
*Which rings seem to move when you shift your gaze?*

**Build.** Make several annuli of repeated asymmetric sectors ordered black, dark gray, white, light gray. Reverse the order on alternate rings. Let students reverse a selected ring, equalize the intermediate grays or choose a fixation point. Use original geometry.

**Check.** Place fixed radial guides over a ring and compare two captures taken without interaction. Require identical stimulus buffers and no running clock. Compare the original order with a symmetric sequence. Accept an entirely stationary report.

### 31 · Negative afterimage
*What, if anything, remains when the colored shape disappears?*

**Build.** Let the learner choose a moderately saturated disk or asymmetric leaf, its hue and a 5–15 second interval. Keep a small central marker. Switch once to a uniform neutral field. Offer a color picker only after the observation.

**Check.** Compare the learner’s selected swatch with the actual neutral test field and a no-exposure trial. Verify no previous sprite, alpha trail or complementary image remains. Explain the distinction between an afterimage and a software crossfade.

### 32 · Troxler fading
*Which patches become harder to see while you look at the center?*

**Build.** Arrange six low-contrast Gaussian patches around a fixed marker. Let students vary distance from center, blur and contrast. Invite them to hold a comfortable gaze briefly, then look directly at a patch. Offer a button to record a reported change.

**Check.** Show a contrast profile through a selected patch before and after. Compare with a deliberately shifted patch on demand. Verify the original image never changed during observation. The timer records elapsed time only, without claiming to track gaze.

### 33 · Waterfall motion aftereffect
*What direction does a still pattern seem to move after watching motion?*

**Build.** Generate a seamless low-contrast texture of irregular horizontal marks. Translate it steadily downward for a selected 5–15 seconds, then freeze at the current position. Let students reverse the direction and compare with a stationary control.

**Check.** Ask for Up, Down, Still or Unsure. Reveal a frame-position graph and a fixed reference mark. Confirm zero displacement throughout the test interval and no discontinuity at the freeze. Avoid a visible jump at the wrap boundary.

### 34 · Tilt aftereffect
*Where would you set a line so it looks vertical?*

**Build.** Take a baseline vertical match. Present a softly windowed grating tilted ±15° from vertical for a short chosen interval. Replace it with a near-vertical adjustable grating in the same location. Let the student rotate it in 0.5° steps and commit a match.

**Check.** Reveal true vertical and compare the signed match with baseline. Repeat with the opposite adapting angle after a break. Test the convention that clockwise is positive and the 180° equivalence of line orientations.

### 35 · Numerosity adaptation
*Which cloud appears to contain more dots?*

**Build.** Show two equal circular apertures with 20 and 80 dots, followed by two fresh 40-dot arrays. Let the learner reverse the adapting sides and choose which test cloud looks denser or more numerous. Offer separate fixed-dot-size and equal-total-ink conditions.

**Check.** Freeze and count the test dots with numbered groups of five. Use seeded nonoverlapping placement. Check counts, containment and total disk area for the selected condition. Discuss density, dot size and ink as competing cues. Avoid claiming the task isolates number perception.

## Depth and Interpretation

### 16 · Kanizsa triangle
*Which edges can you trace through the empty space?*

**Build.** Put three radius-54 dark disks at the vertices of an equilateral triangle of side 280. Remove a 60° sector facing inward from each. Add optional broken outlines of an inverted triangle behind the implied surface. Rotate the gaps away from alignment.

**Check.** Highlight actual path boundaries and probe the midpoint of an implied side with the optional outlines off. Verify uniform background there. Show the inferred triangle in a separate dashed overlay only on request.

### 17 · Rubin’s vase
*What appears to be in front?*

**Build.** Draw an original forehead, nose, lips and chin as one cubic Bézier contour. Reflect across the vertical center and close the central region to form a goblet. Let the learner reverse polarity, narrow the stem and choose a region to emphasize.

**Check.** Trace one shared boundary first as a face and then as the vessel rim and stem. Verify both fills use the same boundary with no gap. Record Vase, Faces, Both or Unsure without marking a correct interpretation.

### 18 · Necker cube
*Which corner seems closest? Can that change while the drawing stays still?*

**Build.** Connect corresponding vertices of two 190-unit squares separated by (75,−60). Render all twelve edges at equal weight. Let the learner select a front face or report uncertainty. Vary the offset without adding perspective convergence.

**Check.** Offer two cue layers that suppress different rear edges and tint the selected near face. Return to the neutral wireframe between views. Verify the eight projected vertices are identical in all three states. Explain that the cue changes the drawing.

### 19 · Duck–rabbit
*Can you find a second animal in the same outline?*

**Build.** Create an original line drawing with two long tapering lobes facing left, one shared eye and a rounded head. Make the gap read as a bill opening or the space between ears. Test the uncaptioned drawing with fresh viewers before adding hints.

**Check.** Point to the same lobes with alternate bill and ear annotations. Toggle the two readings without changing the contour. Compare the base layer before and after. Offer rotation as an independent exploration.

### 20 · Penrose triangle
*Can you follow one beam all the way around?*

**Build.** Construct three thick beams on an isometric triangular layout. Use three consistent face shades and local masks at each corner to create a continuous-looking loop. Build an alternative forced-perspective model with separated ends aligned from one camera.

**Check.** Trace the conflicting depth relations under the intended rigid right-angle interpretation. Show an exploded view and orbit the separate model to expose its gap. Verify the split endpoints project together at the design viewpoint and separate off axis. Label the physical workaround clearly.

### 36 · Shepard’s tables
*Could one tabletop fit on the other without stretching?*

**Build.** Define one oblique parallelogram with adjacent vectors (175,0) and (75,85). Make the other by rotating the same polygon roughly 90°. Add independently drawn legs and edge thickness so one table recedes into depth and the other extends sideways. Let students change leg visibility and rotate a tracing.

**Check.** Snap the tracing onto the other top using only rotation and translation. Verify all six pairwise vertex distances agree. Show corresponding edges. Clarify that the claim concerns picture-plane shapes.

### 37 · Ames room
*Can two figures of equal height appear very different in size?*

**Build.** Start with a rectangular room seen through a pinhole camera. Move each far corner along its original camera ray, scaling the floor and ceiling endpoints on one side by 1.5 about the eye. Connect the new vertices and project a matching floor grid. Put identical upright figures at the two back corners. Let students swap their positions and slide the camera sideways.

**Check.** Show a top view, side elevation and projected-height rulers. Verify the room corners match the regular room at the design viewpoint, while equal world heights project in inverse proportion to camera depth for a level camera. Off-axis viewing should expose the distortion.

### 38 · Ames window
*Does the window turn all the way around or swing back and forth?*

**Build.** Rotate a trapezoidal window with a taller stile on one side around a vertical central axis using near-orthographic projection. Add mullions and consistent painted bevels. Let the learner vary the taper down to a rectangle and mark perceived reversals on an angle dial.

**Check.** Reveal a synchronized overhead view, a colored front-face marker and an unwrapped rotation angle. Verify the angle increases monotonically through 360° during forward playback even when projected width decreases. Provide a scrub-only mode.

### 39 · Hollow-mask illusion
*Is the nose pointing toward you or away?*

**Build.** Build an original stylized face height field from smooth bumps for forehead, cheeks, lips and nose with depressions for eye sockets. Negate depth for the hollow version. Recompute normals and use soft directional shading. Let the student change lighting, move the camera and compare a convex version.

**Check.** Show a labeled horizontal cross section through the nose and a profile view. Verify the nose’s signed depth reverses relative to the rim. Pilot with an upright and inverted face to explore the role of familiar shape. If recognition is weak, refine the mesh before increasing shading contrast.

### 40 · Reverspective
*Which parts of the corridor seem to follow you as you move?*

**Build.** Make two shallow truncated pyramids protruding toward the camera. From a central viewpoint project an original drawing of receding corridors onto the relief so the painted far walls land on the nearest caps. Bake the coordinates once. Let students move the camera sideways or flatten the relief.

**Check.** Toggle wireframe and painted surfaces, then show an overhead slice. At the central view compare with a flat copy of the corridor image. Off center track a near cap and a distant seam. Test that texture coordinates remain attached to the mesh when the camera moves. Reprojecting each frame would erase the cue being investigated.
