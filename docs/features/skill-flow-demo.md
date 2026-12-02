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
- `frontend/public/ee/skill_flow/demo/index.html` holds the viewer and its embedded workflow data.
- `vercel.json` maps the public route to this file before the main application fallback.

## Current Design
Refresh the snapshot by replacing the HTML with a new viewer export. Verify that the public route returns the exported HTML and that the family selector works after a reload.

## Change Notes
- 2026-12-02 · Added the standalone demo route.
