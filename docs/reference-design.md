# Reference inspection

Inspected the public reference in headless Chrome at 1440 × 900 and 390 × 844. Captured the full desktop page and successive mobile viewports. Computed styles were read in the browser. Screenshots were captured after scrolling, so transient positions can differ from the settled layout.

## Layout and visual system

The desktop introduction fills the viewport. A centered circular portrait sits above the greeting, large single-line gradient name, cyan role, muted introduction and two pill buttons. A fixed right-hand dot rail tracks sections. The mobile view uses a compact top bar, stacked actions and a bottom navigation dock.

The reference timeline uses a central vertical line and alternating narrow cards with colored edge accents. Project details occupy wide panels. Skills use a two-column grid on desktop and one column on mobile. Achievements use checkpoint cards. The coding section contains orbit graphics and data panels. Contact uses a centered form and compact social icons above a minimal footer.

Measured desktop typography uses Outfit for headings, Inter for body and JetBrains Mono for labels. Hero heading is 88px, weight 900, line height 0.95 and letter spacing -2.64px. Section headings are 72px, weight 800, line height 1.1 and spacing -1.44px. Body text is 16px with 1.6 line height. Cards use subtle translucent borders and roughly 16–20px corners. Wide panels sit within approximately 1200px content width.

The visual palette includes near-black backgrounds, violet #8b5cf6, cyan #06b6d4, text #f3f4f6 and muted gray. The reference uses scattered points of light, diffuse violet and cyan illumination and dark transparent panels.

## Motion and interactions

The hero presents its portrait and text in sequence. Scroll captures show directional timeline entrances, a highlighted progress dot and animated section labels. Project panels have accent borders and hover feedback. Skill cards use small status indicators. Orbit graphics rotate. Buttons and navigation respond to pointer interaction. The mobile dock provides direct section navigation.

Exact internal spring parameters and all animation durations were not established from screenshots. Implementation timings are tuned approximations. The reference was observed with automated scrolling, so pointer trails and rapid manual scrolling were not fully measured.

## Adaptation

Keep Sandeep's existing sections, projects and links. Use the existing Framer Motion dependency for component interactions and scroll values. Apply directional timeline reveals, staggered cards, scroll-linked ambient depth and responsive navigation. Avoid pinning or horizontal scrolling that would disrupt the existing reading order.
