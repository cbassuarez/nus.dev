# nus Standard icon kit

Start with `newsreader.svg` in your vector editor. Duplicate the file,
then edit the path in **02 · Letter**. All six SVGs contain outlines, so
you can begin without installing any fonts.

## Keep the orbit

The drawing reads from back to front. **01 · Orbit behind** passes
behind the letter. The middle layer clips the bottom of the letter at
the curve of the orbit. **03 · Orbit in front** crosses the feet.
Keep both arcs and the clip aligned. Hide the front layer for a moment
to inspect the join, then turn it back on before exporting.

Try a new arch, a different stem or a new finish. Check that the letter
still reads as an n at 16 pixels. Leave air around the open tips on the
right. The artboard is square and transparent, so the desktop supplies
the background. The same signal color drives both arcs.

The SVGs are flat construction drawings. Their 7-unit dark stroke
stands in for the curved edge of the pearl face. Compare your work
with the finished app renders in `reference/` at 256 pixels.

## Proof a change

1. Open `proof.html` in your browser after extracting the whole ZIP.
2. Drop a copy of your SVG or PNG on the page. Check Paper and Ink at
   16, 32, 64, 128 and 256 CSS pixels.
3. Leave both orbit fills set to `#c8102e` to try other Space signals
   in the preview. A design that depends on a single color will change
   character on another desktop.
4. Choose **Save PNG · 1024** for a transparent preview. Start from
   vector artwork for a sharp export. Keep the editable source too.

The proof runs locally. It changes matching fills for inspection and
does not modify your artwork or submit anything.

## Construction

`geometry.json` contains the six original n paths, their optical bounds
and the orbit parameters. The 1024-pixel SVGs use a 512-unit viewBox.
The ellipse is centered at (256, 276.48) and tilted −24°. Its radii are
250.88 and 81.92. The sweep starts at 0.57 radians and leaves a 0.90-radian
gap. The band tapers at both ends. Reuse the SVG paths for exact edges.

| File | Letter source | Optical scale |
| --- | --- | ---: |
| newsreader.svg | Newsreader Italic | 1.00 |
| plex.svg | IBM Plex Mono SemiBold | 0.86 |
| plex-italic.svg | IBM Plex Mono Italic | 0.86 |
| silkscreen.svg | Silkscreen Regular | 0.84 |
| bungee.svg | Bungee Regular | 0.70 |
| rubik.svg | Rubik Mono One Regular | 0.70 |

The Standard desktop icon has a single rounded volume. Pearl enamel
covers the front. A polished black coating curves around its sides and
back. For a 3D study, try a roughness of 0.17 for enamel, 0.13 for the
black coating and 0.065 for the glass orbit with a refractive index of
1.47. Tint the glass with the signal color, use soft lighting, and
leave the floor and backdrop transparent. The reference renders show
the default red signal. The app evaluates the color at runtime.

## Sources and credits

The [flat geometry](https://github.com/cbassuarez/nus/blob/main/crates/render/src/icon.rs),
[desktop renderer](https://github.com/cbassuarez/nus/blob/main/crates/render/src/dock_icon.rs)
and [material notes](https://github.com/cbassuarez/nus/tree/main/assets/icon/material)
describe how nus builds the mark. The reference PNGs are the six native
startup frames from `assets/icon/dock/` in that repository.

The kit includes [the project license](LICENSE.txt) and [notices for
the five font families](licenses/). If you start from another typeface
or incorporate other artwork, include its source and applicable terms
with your editable file.

## Propose a design

Create a branch in your [fork of nus](https://github.com/cbassuarez/nus/fork).
Add three files in `design/icon-submissions/<slug>/`. Replace `<slug>`
with a short name for your design.

- `source.svg` keeps the layers separate and type outlined.
- `preview.png` is your transparent 1024 × 1024 export from the proof.
- `README.md` gives the design name, your credit, what you changed,
  your rights to share the artwork and any source credits and terms.

[Compare your branch](https://github.com/cbassuarez/nus/compare?expand=1)
with `cbassuarez/nus` on `main` and open a public pull request for review.
Submitting a design doesn’t guarantee inclusion.

[Design and submission guide](https://cbassuarez.com/nus.dev/icons/)
