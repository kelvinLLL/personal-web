---
status: active
entrypoints: [/ee/skill_flow/demo]
hard_constraints: [Standalone static export]
design_notes: [Keep the exported graph and its data together]
last_updated: 2026-12-02
---

# IPRAN Skill Flow Demo

## Goal
Let readers explore the published IPRAN troubleshooting workflows.

## Scope
The public route serves the self-contained Skill Flow viewer snapshot.

## File Structure
- The Cloudflare Pages project `ee-skill-flow` holds the exported `index.html` and its embedded workflow data.
- `vercel.json` maps the public path to the Pages production URL before the main application fallback.

## Current Design
The reader stays on the personal site URL. Publish future self-contained viewer snapshots to the main branch of the Pages project. Check the public path and the Pages origin after each release.

## Change Notes
- 2026-12-02 · Mounted the Cloudflare Pages demo at the public route.
