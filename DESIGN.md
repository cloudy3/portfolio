# Glass Heart Field + Japanese Kinetic Minimalism

This document is the canonical visual brief for the portfolio. When a comment,
component name, or older design note conflicts with it, this document wins.

## Design read

A developer portfolio for recruiters, engineering leaders, and technically
literate design audiences. The interface is calm and editorial; a continuous
geometric field supplies the expressive motion.

The visual language is inspired by the title sequence for *Glass Heart*. This
is a reference for composition and movement, not a literal recreation. Japanese
influence comes through typography, traditional pigments, disciplined empty
space, and precise cadence. The site should not resemble a game interface.

Current design dials:

- Design variance: 8/10. Asymmetric, art-directed compositions.
- Motion intensity: 8/10. Cinematic field motion with restrained UI motion.
- Visual density: 3/10. Editorial and spacious rather than app-like.

## Core idea

One fixed canvas sits behind the site and recomposes itself as the reader moves
between sections. Each treatment is a variation of one material system, not a
separate animation demo. Typography remains still while the field flows around
protected content regions.

The field must feel composed around the content, never placed indiscriminately
behind it. Keep-out regions are therefore a defining design feature, not merely
an accessibility workaround.

## Principles

### 1. One field, many compositions

The hero braid, rails, ribbon, lattice, diagonals, planes, and bars belong to
the same family. Preserve common line weights, opacity, tempo, edge quality,
and density behavior. A treatment may change geometry and pigment, but it must
not introduce its own unrelated glow, shadow, texture, or physics.

The quantified treatment profile is:

| Treatment | Use | Energy | Tempo | Population floor |
| --- | --- | ---: | ---: | ---: |
| Lines | Home hero | 1.00 | 0.90 | 0.55 |
| Bars | Projects catalogue | 0.75 | 0.85 | 0.25 |
| Rail | Work and project details | 0.80 | 0.80 | 0.25 |
| Ribbon | About | 0.55 | 0.65 | 0.12 |
| Lattice | Skills | 0.65 | 0.80 | 0.18 |
| Diagonal | Experience | 0.70 | 0.80 | 0.28 |
| Planes | Contact | 0.85 | 1.00 | 0.22 |

Stroke compositions use 1px hairlines and 1.5px emphasis strokes. Supporting
ink marks are capped at 20% on light backgrounds and 12% on dark backgrounds.
The six-second breathing cycle and 700ms section handoff are shared globally.

### 2. Japanese influence without costume

Use Zen Kaku Gothic New, cool sumi-like neutrals, shu-iro vermilion, and the
supporting ai, moegi, and kihada pigments. Use `ma` as measured interval and
composed emptiness. Avoid decorative Japanese text, arcade chrome, score UI,
combo counters, targets, note tracks, and other literal game signifiers.

### 3. Rhythm is cadence

Rhythm remains useful as an implementation constraint: shared spacing units,
one entrance distance, one stagger beat, and deliberate section transitions.
It is not the subject of the interface. Names such as `lane-grid`,
`lane-enter`, and `JudgmentLine` are legacy implementation vocabulary and do
not define the current visual brief.

### 4. Still content, moving atmosphere

The field carries the cinematic energy. Navigation, typography, buttons, and
forms stay quiet and predictable. UI motion exists for hierarchy, feedback, or
state change. It must not compete with the canvas.

### 5. Restraint creates continuity

UI chrome uses ink, neutral surfaces, and one vermilion accent. The animated
field may use the four-pigment palette; the hero is the only polychrome
composition. Other sections use one dominant pigment at a time.

### 6. Accessibility is part of the aesthetic

Text contrast must never depend on a scrim over the field. Reduced-motion users
receive a deliberate still composition. Light and dark themes preserve the
same hierarchy. Focus states, readable type, and stable layout take priority
over animation fidelity.

## Material and shape

- Structural surfaces are sharp and largely transparent.
- Interactive controls alone may use the small control radius.
- Section washes remain inside the active light or dark theme instead of
  flipping the page into an inverted island.
- Avoid generic glassmorphism cards. “Glass Heart” describes the compositional
  reference, not a mandate for frosted panels everywhere.
- Hairlines and flat pigment are preferred to glow, blur, and heavy shadow.

## Typography

- Zen Kaku Gothic New is the primary family.
- Weight contrast carries hierarchy more than extreme size.
- JetBrains Mono is reserved for genuine numbers, dates, and durations.
- Headlines should remain broad, calm, and easy to scan.
- Copy should be direct and technical without mock-poetic design language.

## Layout

The eight-column desktop grid remains a useful composition tool, but it is not
a visible lane metaphor or a mandatory template for every block. Break or span
the grid when the content benefits, while retaining exact alignment and clear
mobile collapse.

Large empty regions must look intentional. `ma` means measured interval, not
the maximum possible spacing. Avoid repeated card grids and repeated 50/50
splits across adjacent sections.

## Motion rules

- Field treatments animate through the shared canvas engine.
- UI entrances travel vertically by a small, consistent distance.
- Staggers use the shared beat rather than arbitrary delays.
- The section hairline sweep marks a transition; it is not a game “hit.”
- Animate transform and opacity where possible.
- Pause the field when hidden and render a composed still for reduced motion.
- Never add motion only because an area feels empty.

## Route and section mapping

- Home hero: polychrome braided lines.
- Selected work: ai rail stacks.
- About: moegi ribbon.
- Skills: kihada lattice.
- Experience: ai diagonals.
- Contact: shu planes.
- Projects catalogue: shu bars.
- Project details: ai rails.

## Guardrails

Do not add:

- literal rhythm-game controls or terminology in visible copy;
- a different animation language for each page;
- frosted cards over every section;
- multiple accent colors in UI chrome;
- arbitrary glows, particles, or perpetual micro-interactions;
- motion over text or imagery that damages legibility;
- opaque section backgrounds that sever the continuous field.
- hard hero cut-outs: the hero copy uses a tight, feathered soft keep-out that
  preserves a faint trace of the line field instead of exposing a rectangle of
  page background. Dense lower-page compositions may still use box or column
  keep-outs where a decisive boundary is part of the composition.

The desired result is recognizably Japanese in restraint and rhythm, visibly
influenced by *Glass Heart* in composition, and unmistakably a professional
engineering portfolio rather than a themed game interface.
