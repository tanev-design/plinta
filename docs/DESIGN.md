# Design
The landing page introduces Plinta and links directly to the interactive guide and tools. Four keyboard-accessible tabs group the remaining destinations. Keep detailed panels closed until a visitor opens one or follows its fragment. The local composer sits below the directory. Preserve the existing lesson engines and article readers.

The [Groq homepage](https://groq.com/) informed the bold opening, two primary routes and four-column layout. Plinta uses its own slanted P mark, warm ribbed WebGL forms, Golos Text and JetBrains Mono. Use vermilion and warm paper in light mode, graphite and orange in dark mode. Surface, text, border and signal tokens apply to generated controls, workbench panels, code, the menu and the mobile dock. Keep artwork, document output and user-selected colors accurate across themes.

The header switches to a menu through 1120px. Directory cards move to two columns through 980px. The introduction and sculpture stack through 720px. Allow wrapping and preserve focus, hash navigation, reduced motion and keyboard rotation. This supersedes older guidance in the root DESIGN.md for the browser app.

## Composition
The [video reference](https://www.youtube.com/watch?v=dqE1uD8wJlU) and [A2UI](https://a2ui.org/) informed a local component registry. On free text, an available browser LanguageModel can stream newline-delimited objects. A local planner handles starters, missing models, failures and empty results. Keep rendering restricted to the catalog in js/workspace.js. Only a subset of A2UI-style messages is supported on the workspace surface (flat updateComponents and a color change through updateDataModel). Full protocol interoperability is outside this implementation.

Try “Създай палитра #aa2244 и типографска скала 20px”, edit the color, then submit “добави градиент”. The workspace keeps up to five blocks. New controls use Bulgarian and English with English as the fallback. Preserve the existing locale packs.

The initial frames under assets/plinta/forms come from the same procedural geometry as js/sculpture.js. Keep their pose and colors in sync with the renderer.

## Beginner sketches
The photo in assets/plinta/amber-plinth.jpg is a generated architectural study. The comparison slider uses the photo coordinates in js/sketches.js. Update the overlay if the composition changes. The live perspective, light and composition studios use orange construction marks. Keep instructional samples distinct from historically specific artwork.

Sketches use local SVG paths and three captions. Each disclosure loads its drawing on demand. Only one sequence plays at once. Respect reduced motion, provide manual steps and replay, and keep the text understandable on its own. Use the existing glossary definitions and tips for guided study where a related illustration is unavailable.
