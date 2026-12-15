# Working with agents

`/working-with-agents` is a static overview. `/working-with-agents/skills` serves the same page for existing links. No JavaScript, tabs, stage selectors, or disclosures are required to understand it.

## Page structure

- Feature delivery leads with a human-defined feature as input. Agents draft the implementation plan; independent review and simplification precede Aaron's plan review. The forward path leaves that approval checkpoint, leading to implementation and validation, independent code review and simplification, and Aaron's implemented-code review. Separate revision loops return to the plan and code.
- A narrative beside the compact diagram explains the distinguishing choice: independent agents using different models, including a simplification agent, review the plan before Aaron sees it. Catching alignment issues at that point is cheaper and easier than correcting implemented code. Provider and version names are intentionally omitted.
- Each of the four skills or agents has a full-width section with its own narrative and artifact diagram. Narrative panels alternate right, left, right, left on desktop. On smaller screens each narrative precedes its diagram.
- High-stakes code reviews show a reviewer-selection decision, three core reviewers, and all six available risk-specific reviewers. The two role groups have equal widths and a distinct gutter; symmetric split and merge paths meet their centers. Findings remain independent until the referee checks them. The presence of a specialist in the diagram does not imply every review runs all nine.
- UI/UX audit is a closed loop: the interface under review leads to one human walkthrough/feedback node, then agent revision and retesting, then back to the same interface. This represents repeated walkthroughs without duplicating the human step.
- Designer Agent sets direction for the implementation agent, independently reviews the result, and returns feedback. It uses Aaron's preferences to make routine choices and escalates only uncertain decisions. This describes the website narrative; it does not change the installed skill's operating instructions.
- Paper and screen shapes represent artifacts; solid arrows advance the work; dashed arrows return it for revision or review. Bordered handoff nodes provide explicit targets for incoming and outgoing arrows. The plan-to-build handoff uses one continuous SVG path across the gutter. Plan/code revision labels sit beside the dotted return paths. Warm annotations identify Aaron's judgment.
- Projection Mapper and Beacon lead the project examples with product-definition case studies. CMMS links to its product-principles example. Product descriptions appear under each title, followed by a link that names the case-study topic. Artifact-provenance captions are retained in detailed case studies rather than repeated on these cards.

The feature workflow summarizes Aaron's use of `implement-ticket` for whole features and substantial changes. Early correction is a qualitative insight, not a measured cost claim. Shipping or review by others remains Aaron's decision. Temporary model trials, private source paths, employer-specific references, and operational instructions are excluded.

## Editing

- `data/agent-overview.json`: concise copy and example metadata.
- `views/agent-overview.ejs`: static overview.
- `views/partials/agent-visual-*.ejs`: static artifact diagrams for each skill.
- `views/partials/agent-narrative.ejs`: shared narrative-panel treatment.
- `views/partials/diagram-arrow.ejs`: shared progress arrow.
- `views/partials/agent-bridge.ejs`: connected plan-to-implementation handoff node.
- `public/css/agent-overview.css`: page layout and consistent flow styling.
- `data/agent-walkthrough.json`, `views/agent-walkthrough.ejs`, and `public/js/agent-walkthrough.js`: optional detailed project records and their media.
- `data/agent-skills.json`: archived source summaries for the original skills explanations; not loaded by the overview.

CMMS is the visible project label. Existing `/working-with-agents/malpais` URLs and claim fragments are preserved. `#skills-implement`, `#skills-review`, `#skills-ux`, and `#skills-designer` remain valid on the overview.

## Evidence and privacy

Working decisions are paraphrased. Private conversation identifiers, raw excerpts, internal audit recordings, local paths, and credentials stay outside the publishable tree. CMMS footage uses synthetic local data. Projection captures show local authoring and historical device evidence, not physical-projector acceptance. Beacon remains a design/simulator prototype. The existing noindex metadata and headers are retained; they are not access control.

The supporting interface drawings are labeled schematics, not captures of actual product defects or measured before/after results. Council marks illustrate how candidate findings are checked and resolved; dismissed candidates do not become actionable findings. Additional specialist roles depend on the review scope. Beacon's prototype status remains in its product description. CMMS's detailed inherited-platform evidence is preserved; it is not relabeled as a verified zero-to-one case study.

## Release

Render deploys `main` automatically. Publication remains a separate user-authorized action from previewing this redesign.
