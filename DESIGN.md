---
name: Shoebox
description: A school shoebox diorama where paper cutouts and stick puppets move to teach English words.
colors:
  paper: "#fbf8f0"
  ink: "#2b2622"
  mat: "#17574c"
  yellow: "#f6c531"
  pencil: "#1d4f91"
  cut-edge: "#8d8376"
  cast-shadow: "#2b1d0e"
  cardboard: "#cfa676"
  cardboard-flute: "#9a7447"
  box-floor: "#b58a5a"
  sky: "#58aee0"
  grass: "#56a546"
  hill: "#3c8c40"
  pond: "#2c7ac0"
  path: "#e3c58c"
  cloud: "#fdfdfb"
  ruled-blue: "#3d7bc4"
  ruled-red: "#d8473a"
  tag-blue: "#2e6fbd"
  tag-orange: "#ef8a2b"
  tag-green: "#3f9447"
  brass: "#d4ad3c"
  tape: "#ead9a2"
  stick: "#e6c998"
typography:
  strip-word:
    fontFamily: "Andika, sans-serif"
    fontSize: "4.6cqw"
    fontWeight: 700
    lineHeight: "8cqw"
  strip-sub:
    fontFamily: "Andika, sans-serif"
    fontSize: "3.1cqw"
    fontWeight: 400
    lineHeight: 1
  tag-label:
    fontFamily: "Andika, sans-serif"
    fontSize: "clamp(13px, 1.3cqw, 22px)"
    fontWeight: 700
    lineHeight: 1
  sign-letter:
    fontFamily: "Andika, sans-serif"
    fontSize: "84px"
    fontWeight: 700
rounded:
  tag: ".4cqw"
  ring: "10px"
  stick: "8px"
spacing:
  strip-gap: "1.8cqw"
  strip-pad: "0 3cqw"
  tag-pad: "1.2cqw .7cqw .7cqw"
components:
  sentence-strip:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.strip-word}"
    height: "8.2cqw"
    padding: "{spacing.strip-pad}"
  paper-tag:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.paper}"
    typography: "{typography.tag-label}"
    rounded: "{rounded.tag}"
    width: "8.4cqw"
    padding: "{spacing.tag-pad}"
  paper-tag-pressed:
    backgroundColor: "{colors.yellow}"
---

# Design System: Shoebox

## Overview

<!-- markdownlint-disable-next-line MD036 -->
**Creative North Star: "The School Shoebox"**

The whole app is one diorama: a corrugated cardboard box open to the viewer, sitting on a green cutting mat. Everything in it is paper. Things are cutouts with a white cut margin, a grey cut edge and a cast shadow. Children are jointed paper puppets on craft sticks, held by brass brads. There is no menu and no card. The scene is the lesson, and only target words move.

The world stays saturated and hand-made: construction-paper colours, slightly crooked polygons, tape, ruled lines. Words appear on one primary-ruled sentence strip in Andika. Three paper tags taped to the box walls hold the only controls.

The build matches the contract. One divergence: the cutouts are flat polygons with no hand-drawn wobble beyond the point lists, so the "cut by scissors" feel comes from the filter and the angular shapes.

**Key Characteristics:**

- Paper on cardboard on a mat; depth comes from one cast-shadow recipe.
- Saturated flat fills with no gradients except the box walls and ceiling.
- Andika only, in two weights.
- Motion is stick-puppet motion on named words, and nothing else moves.
- Sizes use container units (cqw) so the box scales as one object.

## Colors

A warm cardboard and cream-paper neutral set under saturated primary construction paper, on a deep green mat.

### Primary

- **Mat Green** (#17574c): the cutting mat behind the box, with a 48px grid of faint white lines (#ffffff12).
- **Pencil Blue** (#1d4f91): the home-language subtitle on the strip.
- **Marker Yellow** (#f6c531): the pressed state of a tag.

### Secondary

- **Sky Paper** (#58aee0), **Grass Paper** (#56a546), **Hill Paper** (#3c8c40), **Pond Paper** (#2c7ac0), **Path Paper** (#e3c58c): the park scene sheets. Other cutouts use the same saturated family: red #d8473a, orange #ef8a2b, purple #7b4fa3, pink #e86a92, blue #2e6fbd.

### Neutral

- **Paper Cream** (#fbf8f0): cutout margins, the strip, tags, focus rings.
- **Ink Brown-Black** (#2b2622): text on the strip, eyes, shoes, focus-ring dashes.
- **Cardboard** (#cfa676) with flute lines (#9a7447, #b08655): the box. Walls shade from #c99d6d to #91693d.
- **Cut Edge Grey** (#8d8376): the one-pixel-style outline inside the paper filter.
- **Cast Shadow Brown** (#2b1d0e at 38%): every shadow in the scene. The CSS drop-shadows use the same hue at 40%.
- **Brass** (#d4ad3c, edge #7d6117) and **Masking Tape** (#ead9a2 at 85%): brads and tape pieces.

### Colour Rules

**The Paper Rule.** Every fill is an opaque paper colour. Transparency appears only on tape and shadows.

**The One Shadow Hue Rule.** Shadows are warm brown (#2b1d0e), never black and never grey.

**The Skin Variety Rule.** Puppet skin, hair, shirt and trousers are set per puppet through custom properties (--skin, --shirt, --pants, --hair). Seven puppets use seven different combinations.

## Typography

**Display Font:** Andika (sans-serif fallback), self-hosted woff2, weights 400 and 700, latin subset.
**Body Font:** none; the app has no running text.

**Character:** A literacy face with single-storey a and g, so a child sees the letter shapes they are taught to write.

### Hierarchy

- **Strip word** (700, 4.6cqw, line-height 8cqw): the English word and its -ing form on the sentence strip.
- **Strip sub** (400, 3.1cqw, line-height 1, Pencil Blue): the French or Spanish word, shown only when a grown-up has set a home language.
- **Sign letter** (700, 84px in scene units): the four letters of the hanging "park" sign, each in its own paper colour.

### Type Rules

**The Andika Only Rule.** No second family. Hierarchy comes from weight and size.

## Layout

One 16:10 stage (width min(100vw, 160dvh)), centred on the mat, set as a container (container-type: inline-size). The scene is a single SVG on a 1600 by 1000 viewBox. Strip and tags use cqw so they scale with the box.

The strip sits top centre on the box rim at 1.7cqw from the top, tilted -1.2deg, with a minimum width of 32cqw so it does not resize between a verb and its -ing form. Tags sit on the walls: Read it left (2.7cqw, 23cqw), next box left (37cqw), Find it right (16cqw), calm right (30cqw). In a portrait orientation the stage rotates 90deg and fills the screen, so the box lies on its side.

The scene reads back wall, then side walls, then floor in perspective. Seven puppets stand on the floor, each in a slot cut in the floor unless it is free (hide, swim).

## Elevation & Depth

Depth is physical, not tonal. Paper sits above cardboard and casts a soft shadow to the lower right.

### Shadow Vocabulary

- **Paper filter** (#paper): a 5px cream margin, a 6.2px grey cut edge (#8d8376), then a blurred shadow (stdDeviation 5, offset 11 and 13, 38% opacity). For things cut from white or cream paper and for puppets.
- **Cut filter** (#cut): shadow only (stdDeviation 4, offset 9 and 10, 38%), no margin. For shapes cut straight from coloured paper.
- **Tooth filter** (#tooth): fractal noise (baseFrequency .85, 2 octaves) laid over the sky and floor sheets as paper grain.
- **Strip and tag drop-shadow** (drop-shadow(.3cqw .5cqw .35cqw #2b1d0e66)): the CSS equivalent for the strip and the tags.
- **Stage drop-shadow** (drop-shadow(0 1.2cqw 1.4cqw #06211c8c)): the box on the mat.

### Named Rules

**The Cast Shadow Rule.** The shadow always falls down and to the right, at about 11 by 13 scene units. A new cutout takes #paper or #cut and gets no other shadow.

## Shapes

Angular. Cutouts are straight-edged polygons with slightly uneven corners, as if cut by scissors. Round forms are used only where the real object is round: puppet eyes, brads, tree canopy, clouds built from overlapping polygons. Controls have small corners (.4cqw). The focus ring uses 10px corners. Craft sticks use 8px corners.

## Components

### Puppet (signature component)

One template builds all seven children in JavaScript, so every child has the same skeleton. The scene file sets only place, scale, colours and hair style (data-hair 0 to 2).

- **Joints:** four limbs (arm l, arm r, leg l, leg r), each a group that rotates around a brass brad (r 4.6, #d4ad3c). Left limbs are the right limbs mirrored with scale(-1 1). Rest and word poses are set with --r on .limb.
- **Stick:** a craft-stick rect (#e6c998, width 18, height 86; 175 for jump) rises through a slot rect (#33230f with a #d6b587 edge) in the floor. A clipPath hides everything below the slot. Free puppets (hide, swim) have no stick and no slot.
- **Paper:** the body group carries filter #paper.
- **Travel:** a data-travel value sets the slot length and the horizontal travel of run and walk.

### Sentence Strip

A cream paper strip with a primary handwriting ruling: blue head line and base line (#3d7bc4, .16cqw) and a red dashed midline (#d8473a, .13cqw). Masking tape (#ead9a2d9) holds both ends. It stays hidden until the first touch. It enters by dropping in from above and tilting (tape animation, .45s). Each line fades in over 150ms. A line is a word, its -ing form, or a short sentence. A sight word in a sentence is plain ink and is a button that speaks the word.

### Sound Tiles

The scene's word is laid on the strip as scraps of construction paper, one scrap per sound, the way a child lays out cut letters. The colour carries the sound class and nothing else: Marker Yellow (#f6c531) for a vowel sound, Lens Blue (#bfe1f6) for a consonant sound, plain grey paper (#e6e2d8, grey letter) for a silent letter. Scraps are cut crooked (two clip-path quadrilaterals) and tilted between -1.4deg and 1.6deg, with one cast shadow under the whole word. While the word is spoken, each scrap is picked up in turn, left to right (.5s, .16s apart). In calm mode the scraps stay down. A scrap is a button and speaks its sound when a recording exists; without one it is disabled and keeps full ink.

### Heart Mark

A red paper heart (#d8473a, an angular ten-point polygon, 1.5cqw) sits above the part of a word that breaks the letter-sound rules. It marks one spelling, never a whole word.

### Paper Tags

Four tags: Read it (a scrap of the ruled strip with three sound tiles), next box (two stacked cardboard boxes with an ink arrow), Find it (magnifier), calm (orange snail). The next-box tag is not a toggle and has no pressed state. Each is a cream paper square (8.4cqw, aspect 1:1.08) with a tape strip, tilted a few degrees. Pressed state (aria-pressed true) turns the paper marker yellow and straightens the tag. Focus is a dashed cream outline (.35cqw, offset .5cqw). Transition: rotate .2s and background-color .2s, cubic-bezier(.16, 1, .3, 1).

### Focus Ring on Cutouts

Two stacked rects, measured once at rest: a 10px cream stroke under a 4px dashed ink stroke (14 10), like a cut line on a worksheet. It shows only on :focus-visible.

### Motion

Motion lives with the words. Each word has one named keyframe set, started by adding class .go to its cutout and removed when its animations finish.

- **Puppet moves:** run (there-and-back 2.4s), walk (there-and-back 4.2s), jump (hop .62s x3), dance (sway 1s x3), hide (slide into a slot, 4.2s), swim (lap 3.6s), play (toss .9s x3). Limbs swing with swing/reach/wheel keyframes that start and end at the rest pose.
- **Object moves:** swing (pendulum 3.2s), slide (roll 2s), tree (rustle and fall 1.6s), grass (ripple 1.2s), flower (grow .9s, staggered .12s), park (letters hop, staggered .12s), playground (lift .5s on the mat and its things).
- **Hint:** a wiggle (.5s x2) on the wanted word in Find it.
- **Calm mode:** [data-calm] on the root replaces every motion with one 0.4s nod (10px up and back); the strip fades in over .14s. Calm starts on when prefers-reduced-motion is set and is saved on the device.
- **Easing:** cubic-bezier(.16, 1, .3, 1) for arrivals; ease-in-out for swings; cubic-bezier(.2, .7, .4, 1) up and (.6, 0, .8, .3) down for hops and tosses.

## Do's and Don'ts

### Do

- **Do** make every new thing a paper cutout with filter #paper (cream or white paper) or #cut (coloured paper).
- **Do** build a new child from the puppet template; set only position, scale, --skin, --shirt, --pants, --hair and data-hair.
- **Do** put one motion on one word. Start it with .go and let it end by itself at the rest pose.
- **Do** keep text in Andika, and put new words on the sentence strip.
- **Do** give a sound tile its colour from the sound class only: yellow vowel, blue consonant, grey silent.
- **Do** add a calm-mode nod for any new motion, through the [data-calm] rule.
- **Do** make every target word a role="button" cutout with its word as its name.

### Don't

- **Don't** move or sound anything that is not a target word. Decoration stays still.
- **Don't** use flat rounded vector art, pastel grounds or a card menu. The scene is the interface.
- **Don't** add a score, a fail sound or a reward effect.
- **Don't** use a shadow in any hue except warm brown, or in any direction except down and right.
- **Don't** use a second typeface.
- **Don't** draw the sounds as outlined boxes or a table. They are loose paper scraps.
- **Don't** put a heart on a whole word, or on a spelling that follows a rule the child will meet later.
