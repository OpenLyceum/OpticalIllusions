# Model — Optical Illusions

## Overview

Compare a perceptual judgment with a measurable feature of a drawing. Each of the four screens contains ten experiments. The table below describes the opening example on each screen. A learner may see either interpretation or no illusion at all.

## Quantities and units

| Screen | Adjustable quantity | Range |
|---|---|---|
| Geometry | Lower shaft length | 168–312 drawing units |
| Light and Color | Surround offset from gray 128 | 0–112 sRGB code levels |
| Motion and Adaptation | Clockwise angle per sample | 30–60 degrees |
| Depth and Interpretation | Horizontal corner offset | 40–145 drawing units |

## Governing equations

The upper shaft measures 240 units. Reveal removes the fins and aligns the left endpoints. For gray squares, the two background codes are 128 plus and minus the offset. Both targets and their connecting bridge use 128 in all channels.

The wheel samples eight times per second. Eight equally spaced spokes repeat every 45 degrees. Within the allowed range, subtracting 45 degrees gives the nearest apparent displacement of an unmarked spoke. At 45 degrees the unmarked frames coincide. The marked spoke shows the actual rotation.

The cube connects corresponding corners of two squares of side 224. For horizontal offset d, the second square moves upward by 0.72d. A front-face fill hides the edges behind it without moving the vertices.

### Other comparisons

The offset in Poggendorff is the vertical displacement from the continuation of the left segment. In Jastrow and Shepard’s tables, the two shapes use identical local coordinates. Their overlays preserve scale. In checker shadow, the shade multiplies the encoded light tile value by 110 divided by that value, matching the dark tile in full light. The gradient is an illustration of shadow, not a photometric lighting model.

The barber pole masks a translating stripe pattern. The motion quartet alternates diagonal pairs every 0.55 seconds. The breathing square has side 236 throughout its rotation. The peripheral drift rings are static.

Adaptation trials last eight seconds by default, or five with the shorter trial preference. They change the image presented to the learner, without simulating an observer’s visual response. The waterfall freezes at its final displacement. The tilt test covers −12.5° to +12.5°. The numerosity test uses 40 dots per side and a seeded arrangement without repeated cells.

The Ames room uses relative depths 1 and 1.5, so the farther figure projects to two thirds of the nearer figure’s height. The window uses the cosine of its angle for horizontal foreshortening. The hollow mask reverses the sign of a face height field and shades it using surface gradients. Reverspective uses lateral parallax between the raised caps and the outer edges.

## Simplifications

Gray codes describe the image, not calibrated luminance. Apparent motion assumes nearest-spoke correspondence. Neither calculation predicts an individual learner’s response. The cube is a parallel projection with two possible depth readings.

## References

See the [Illusions Index](https://www.illusionsindex.org/i) for visual examples and the [implementation notes](implementation-notes.md) for rendering and verification.
