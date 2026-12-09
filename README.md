# Guitar Fretboard Visualizer

An interactive fretboard visualization for the pentatonic scales, built in Elm.
Pick any root note, toggle between major and minor pentatonic, and see all five
"boxes" (positions) laid out across the neck with each box shaded its own
color — matching the style of `fretboard-reference.jpeg`.

![reference](fretboard-reference.jpeg)

## Features

- **22-fret** diagram, six strings in standard tuning (E A D G B E) to start
  with, high E on top to match the reference image.
- **Any number of strings.** The **Strings** stepper (in the display options,
  behind the gear) adds and removes strings at the low end, from one string up.
  A new string is tuned by continuing the pattern of the ones above it —
  standard grows a low B and then an F♯, all fourths and major thirds carry on
  in fourths and thirds — and there are presets for seven and eight strings
  (standard, Drop A, A Standard, Russian, Drop E, E Standard) plus **All
  Fourths** and **All Major Thirds** at any count. The boxes on the top six
  strings stay exactly where they are on a six-string neck.
- **12 root notes** (C, C♯, D, ..., B) selectable with one click.
- **Major / Minor pentatonic** toggle. Major pentatonic uses the same shapes
  as its relative minor, so the five boxes slide together as you change scale.
- **Many more scales**, grouped the way a player looks for them: major and
  minor blues, dominant and minor 6 pentatonics, the seven modes, harmonic
  and melodic minor with their common modes (Ukrainian Dorian, Phrygian
  dominant, Dorian ♭2, Lydian augmented, Lydian dominant, Locrian ♮2,
  Altered), bebop, the symmetric diminished and whole-tone scales, double
  harmonic, Hungarian minor, Hirajoshi and In Sen, and maj7 / 7 / m7 / m7♭5 / dim7 arpeggios, drawn as the
  two-notes-per-string sweep shapes they are played as. The **Shape** switch draws
  a scale in CAGED boxes, as diagonal climbing shapes (the blues and every
  five- and seven-note scale — a mode climbs its parent scale's shapes),
  or with no shapes at all, just the notes.
- **Five colored box regions** drawn as translucent polygons, matching the
  reference:
  - Box 1 — purple
  - Box 2 — orange
  - Box 3 — blue
  - Box 4 — pink
  - Box 5 — green
- **Note names printed on every scale tone**, with the root shown in a dark
  square and every other note in a white circle.
- **All notes (minor)** and **All notes (major)** modes (the **All notes**
  group) —
  not scales at all, just every note on the whole neck, with no box shading.
  Each note is colored by pitch class, a rainbow run round the circle of fifths
  (C red, G orange, D yellow, … F pink): neighboring frets never look alike,
  and across one fret the E-A-D-G strings step smoothly through the rainbow
  while the B string visibly jumps. Each note is also joined to the next
  note round the circle on the string above, so every fret becomes a ladder
  that climbs straight up E-A-D-G and jogs a fret along at the B string
  (tunings in fourths only, give or take a semitone per string — in DADGAD or an open tuning the ladders
  would zigzag without saying anything, so they are left off). The
  chord tones relative to your chosen
  root are
  ringed: root, ♭3/5/♭7 in the minor map, 3/5/7 in the major one. Useful for
  learning note names across the fretboard and for spotting arpeggio shapes.
- **Triads** (major, minor, diminished, augmented, sus2, sus4) — a chord, not a scale, so
  instead of boxes each close-position voicing is lassoed: three chord tones on
  three adjacent strings, one per string, ringed in the color of whichever
  chord tone is in the bass (root position / 1st / 2nd inversion). The
  **Strings** row picks a three-string set (1-2-3, 2-3-4, 3-4-5, 4-5-6 on a
  six-string neck, and so on down a longer one) or shows them all at once, and the chord tones outside the lassos stay on the
  neck for context.
- **A scale's own chords.** The **In key** card on the **Chords** tab lists
  the triad on each degree of a seven-note scale — I ii iii IV V vi vii° in a
  major key, i ii° ♭III iv v ♭VI ♭VII in natural minor, with the chord's name
  under each numeral. Pick one and the boxes give way to that chord's five CAGED shapes, lassoed
  over the scale: its root, 3rd and 5th are marked and the scale's other notes
  stay on the neck, lightly faded. The heading spells the chord out — V **G**:
  G R · B 3 · D 5 — and picks its notes out of the scale's, where their scale
  degrees sit underneath. Diminished and augmented chords (vii°,
  harmonic minor's ♭III+) get their shapes too. Add a neck per chord to see
  a whole progression in one key, one under the other.
- **Build your own scale.** Click any spot on the neck to add that note to
  the scale or take it out, everywhere on the neck at once. The scale buttons
  are just starting points: edit one and its button goes dark, and the heading
  says what changed (`A Minor Pentatonic +2 +6`); put the notes back and the
  button lights up again. The boxes are re-derived for whatever you build, and
  the edited scale is part of the link.
- **Hear any note.** Every click on a string plays the note at that fret, as a
  plucked string, in whatever tuning you have selected. Shift-click to just
  listen without changing the scale.
- **Stack as many necks as you like.** **+ Add neck** copies the neck you are
  looking at; from there the root, scale and tuning buttons reshape whichever
  neck is selected, so you can put A minor pentatonic above a C major triad and
  compare them on one page. Each neck has a grip handle on its left to drag it
  into whatever order you want, and an **×** to drop it. Works with a finger as
  well as a mouse.
- **Highlight shapes.** Press **Highlight shapes** to set a fret window, and everything
  outside it fades to gray, on every neck at once. Practicing a C–Am–G–F
  progression between frets 4 and 8? Set `Frets 4 – 8` and each neck shows you
  the one shape that lives there — box 1, box 1, box 3, box 4 — with the rest
  of the neck out of the way. In the triad modes it keeps the voicings you can
  reach without moving your hand.
- **Highlight string.** Press **Highlight string** to pick one string, and every
  note off it fades back while the string itself is drawn heavier. Walk a scale
  up the low E, or find every chord tone on the G string, without losing sight
  of where the neighboring notes sit. Like the fret window it applies to every
  neck at once, and the two combine — one box, one string.
- **Fret markers** at 3, 5, 7, 9, 12 (double), 15, 17, 19, 21 and fret numbers
  labeled below the neck.

## Running it

Requires [Elm 0.19.1](https://guide.elm-lang.org/install/elm.html).

```sh
# Compile (--optimize: elm.js is the file the site serves)
elm make src/Main.elm --optimize --output=elm.js

# Serve (any static server works — e.g. Python's built-in)
python3 -m http.server 8000
# then open http://localhost:8000
```

Or just open `index.html` directly in your browser after compiling
(modern browsers will load `elm.js` from the same folder with no server).

## How the boxes are computed

The minor pentatonic has one 5-note pattern that repeats every 12 frets, and
which can be carved into five connected "boxes" — each box containing the two
scale notes on each string within a small fret range. Because the B string is
tuned a major third above G (not a perfect fourth like the others), the
shapes shift by one fret across the G–B boundary.

Each scale note on the board is assigned to the box where it serves as the
*lower* of the two notes on its string. This gives every note a unique
primary box (and color). Adjacent boxes share a boundary: the upper note of
box N on a given string is also the lower note of box N+1 on that same
string.

Major pentatonic is drawn by treating it as the relative minor (root − 3
semitones): same shapes, same colors, just a different note highlighted as
the root. So e.g. **C major pentatonic** and **A minor pentatonic** render
with identical box positions, only the dark "root" square moves.

## Files

- `src/Main.elm` — the whole app (model, scale math, SVG rendering).
- `index.html` — host page; loads `elm.js`.
- `elm.json` — Elm package manifest.
- `fretboard-reference.jpeg` — the reference image this visualization is
  modeled after.
