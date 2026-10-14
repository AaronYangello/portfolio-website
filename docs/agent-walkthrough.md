# Working with agents

The portfolio walkthrough lives at `/working-with-agents`. Project routes are `/working-with-agents/malpais`, `/working-with-agents/projection`, `/working-with-agents/beacon`, and `/working-with-agents/skills`. Claim fragments and `#skills-designer` support direct links.

## Editing

- `data/agent-walkthrough.json`: authored summaries of working decisions, supporting media descriptions, historical results, and evidence limits.
- `data/agent-skills.json`: public summaries of the review council and frontend UX workflows.
- `views/agent-walkthrough.ejs` and `views/partials/agent-skills.ejs`: escaped server-rendered content and native disclosures.
- `public/css/agent-walkthrough.css` and `public/css/agent-skills.css`: extensions of the existing portfolio identity.
- `public/js/agent-walkthrough.js` and `public/js/agent-skills.js`: navigation, history, dialogs, and illustrative workflow controls.
- `public/media/agents/`: selected product-context footage, a synthetic dashboard capture, a design mock, and simulator evidence.

Working decisions and workflow rules are explicitly paraphrased. They are not transcript quotations. Keep private conversation identifiers, raw excerpts, internal audit recordings, local source paths, private repository links, and credentials outside the publishable tree. New claims need supporting evidence and visible limits. Diagrams describe a workflow; they do not execute agents or approve real work.

## Evidence boundaries

- Internal audit and UX tracker recordings are replaced by clearly labeled workflow summaries.
- Malpais context footage uses synthetic data in an isolated local recording copy. It does not show the deployed beta.
- The Malpais dashboard image preserves an intermediate wording state; the later change is labeled as a historical agent report.
- Projection context footage shows local Mac authoring and playback. It does not prove a physical projector installation or Pi qualification.
- Projection performance figures are a historical device report, not a controlled benchmark or current test result.
- Beacon sharing is a design mock; the paused sharing image is simulator evidence. Neither proves field accuracy or physical-device battery behavior.
- The council and UX diagrams describe the definitions reviewed in September 2026. The Designer section describes the reusable role established in October 2026. Current project requirements and user direction take priority.

The existing `noindex, nofollow` metadata and headers are retained. They are crawler hints, not access control.

## Release

Render's connected branch is `main`, with automatic deployment on each commit. The build command is `npm install`; the start command is `node app.js`. Merging to `main` therefore publishes the change. The owner requested preparation for publication; obtain final release approval before merging or pushing to `main`. No hosting, credential, or DNS change is required for this content addition.
