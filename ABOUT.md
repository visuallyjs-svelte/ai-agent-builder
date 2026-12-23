---
documentationVersion: 1
visuallyjsVersion: 2
ready: true
---

# AI Agent Builder in Svelte

Visually design AI agent workflows with configurable triggers, actions from third-party providers, conditional branching, custom agent prompts and skills, automatic layout and a property inspector for configuring individual steps.

> **For coding agents.** This guide explains how the starter works and where to make changes. If you already have it running, jump to [Architecture](#architecture).

## Architecture

The workflow graph holds triggers, actions, decision ports and placeholders. App keeps the current picker request separate from the graph so one browser can handle trigger changes, new actions and agent skills.

App uses `setContext` to share the picker callbacks. `showBrowser` controls the overlay while `actionBrowserContext` identifies the object being edited. [TriggerInspector](src/TriggerInspector.svelte) handles trigger selection.

## Project structure

- [DecisionConditionsSection](src/DecisionConditionsSection.svelte) subscribes to model changes with `useVisuallyJsUpdate` and manages the condition ports.
- [App](src/App.svelte) composes the views and binds their inputs.
- [Inspector.svelte](src/Inspector.svelte) — The inspector gets the model from `useSurface` and chooses the fields for each workflow step.
- [Global styles](src/index.css) provide the entry point for the layout and theme.

## Initialisation

[main.js](src/main.js) imports the stylesheet and mounts `App` on the `root` element in [index.html](index.html). [Vite](vite.config.js) compiles Svelte components with the Svelte plugin. App receives `/dataset.json` as its URL. Serve the [sample](public/dataset.json) at the site root. The picker separately loads [triggers](public/triggers.json) or [actions](public/actions.json) according to the picker mode.

## Data model

The [sample dataset](public/dataset.json) includes these fields on its first node.

```json
{
  "id": "2",
  "name": "Create Issue",
  "summary": "Create a new issue in GitHub for a reported bug.",
  "type": "trigger",
  "provider": "GitHub"
}
```

The node id identifies a step in the graph. A trigger has a separate provider and event id. `setTrigger` copies the chosen event’s id, name and description into the trigger record, so editing the catalogue does not rewrite saved workflows.

## Rendering

[EdgeOverlay](src/EdgeOverlay.svelte) derives the label and condition status from the source port. Clicking the label selects that port. [Inspector](src/Inspector.svelte) binds the current selection and chooses the editor for its type.

## User interactions

Choose Change Trigger in the inspector. `openActionBrowser` records the target and opens the action browser. Selecting an entry from [triggers.json](public/triggers.json) closes the overlay and dispatches `setTrigger` in [model-operations.ts](src/model-operations.ts). The inspector then shows the selected event.

## Custom functionality

Adding a condition creates its port, placeholder and edge in a single transaction. Deleting a populated branch asks for confirmation.

## Extending the application

Change an event description in [triggers.json](public/triggers.json), keeping its provider and id. Select that event again and check the new summary. Verify that a different event from the same provider still has its own summary.

## Related documentation

See [Building a rich content app](https://visuallyjs.com/docs/apps/building-an-app?lib=svelte) for component setup and [Adding interactivity](https://visuallyjs.com/docs/apps/adding-interactivity?lib=svelte) for event handling.
