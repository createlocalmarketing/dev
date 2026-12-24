# Create Local Marketing · Website build map

[Open the interactive chart](https://createlocalmarketing.github.io/dev/0-websites/) · [View the step index](https://createlocalmarketing.github.io/dev/0-websites/#steps) · [Share this workflow](https://createlocalmarketing.github.io/dev/0-websites/#handoff)

**[Try the interactive review](https://createlocalmarketing.github.io/dev/0-websites/#demo) · [Read the browser example code](review-demo.js) · [Jump to the feedback steps](https://createlocalmarketing.github.io/dev/0-websites/#capture/1)**

Each of the 169 entries has a stable ID, a task, instructions and a completion check. Open **All steps** and choose **Expand all** for the end-to-end walkthrough. Select **Open in chart** to follow a decision or **Copy step link** to share a specific step.

## Start here in ChatGPT

This is the public source for the shared website workflow. Open the connected GitHub repository **createlocalmarketing/dev**, branch **main**, folder **0-websites/**. Read the latest [workflow data](workflow.json) and [website delivery instructions](AGENTS.md). Use the stage and step IDs to find the part the user wants to change. A public link grants read access. Saving a change requires an authorized GitHub connection with write access.

| What to update | Source |
| --- | --- |
| Stage descriptions, branches, roles, steps and outcomes | [workflow.json](workflow.json) |
| Navigation, map layout, search and sharing | [app.js](app.js) |
| Page structure and appearance | [index.html](index.html) and [style.css](style.css) |

The [feedback example](review-demo.js) demonstrates pinning a note to a sample page, checking the note, reviewing a proposed fix, following a fictional owner decision and comparing the changed preview. It runs entirely in the browser, with no recording, submission or real approvals. Treat any real review as evidence only. Use the authorized private implementation for actual project work.

1. Confirm the requested change, check the current main revision and preserve other work.
2. Edit only the requested public content in this folder. The chart reads the JSON directly. Keep the IDs used in existing links stable. If adding stages, update the chart layout and tests together.
3. Run `node verify.mjs` from this directory. Test the changed paths, search, back navigation and sharing on desktop and mobile.
4. Check main again and commit the tested change without force. When GitHub Pages finishes deploying the revision, open the changed view and verify it. Return its working link and the Git revision.

The public chart describes the website process from project brief through launch and maintenance. It excludes internal tools, full audit criteria, client files and private approvals. Keep those materials in the authorized private project. A workflow edit gives no permission to change any client website or production system.
