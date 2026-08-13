# Task Administration — Technical Specification

Source: `taskadmin.feature`

## 1. Overview

A simple client-side Task Administration web app built with vanilla JavaScript, HTML, and CSS. The user can create tasks and view a list of tasks, so they can manage their tasks. No backend or build tooling is required.

## 2. Tech Stack

- HTML5 for page structure
- CSS for styling
- Vanilla JavaScript (ES6+, no frameworks, no dependencies)
- `localStorage` for persistence across page reloads

## 3. Files

| File | Purpose |
| --- | --- |
| `index.html` | Page structure: task administration view |
| `styles.css` | Styling |
| `app.js` | Application logic: create task, render task list, persistence |

## 4. Requirements Traceability

| Requirement ID | Scenario | Acceptance Criteria |
| --- | --- | --- |
| TASK-001 | Create a task | A task with a title is saved successfully. |
| TASK-002 | List tasks | Tasks created by the user appear in the task list. |

## 5. Behavior / Workflow

1. The user opens the task administration page (`index.html`).
2. The page loads existing tasks from `localStorage` and renders them in the list.
3. The user creates a task by entering a title in the input field and submitting:
   - The title is validated (must be non-empty, leading/trailing whitespace trimmed).
   - On success, the task is added to `localStorage` and appears in the list immediately.
   - On failure, an inline error is shown and the task is not saved.
4. The user views the list of tasks; every previously created task (e.g., "Buy groceries") is shown.

## 6. UI / Page Layout

- Header: "Tasks"
- Input row: text input for the title + "Add" button
- Error message area (shown only on validation failure)
- Task list: each row displays the task title

## 7. Data Model

### 7.1 Task object

```ts
interface Task {
  id: string;        // unique identifier
  title: string;     // required, non-empty, whitespace-trimmed
  createdAt: string; // ISO 8601 datetime (UTC)
}
```

### 7.2 Fields

| Field | Type | Required | Rules |
| --- | --- | --- | --- |
| `id` | `string` | yes | Unique per task. Generated via `crypto.randomUUID()` with a timestamp fallback. |
| `title` | `string` | yes | Must be non-empty after trimming leading/trailing whitespace. Stored trimmed. Max length 200 characters. |
| `createdAt` | `string` | yes | ISO 8601 UTC datetime (`new Date().toISOString()`), set on creation. |

### 7.3 Persistence (`localStorage`)

- Storage key: `tasks`
- Value: JSON-serialized array of `Task` objects.
- Read failures (missing key, `null`, or malformed JSON) are treated as an empty list.

```json
[
  { "id": "task-1", "title": "Buy groceries", "createdAt": "2026-08-13T12:00:00.000Z" }
]
```

## 8. Logic (`app.js`)

- `loadTasks()` — read and parse `localStorage["tasks"]`; return `[]` if absent or invalid.
- `saveTasks(tasks)` — write the task array to `localStorage`.
- `createTask(title)` — validate, build a task object, add to storage, render.
- `renderTasks()` — render the current task list into the DOM.

## 9. Edge Cases

- Empty or whitespace-only title → rejected, inline error shown, task not created.
- No tasks → empty list shown.
- Corrupt `localStorage` data → treated as empty list, no crash.

## 10. Out of Scope

- Editing, deleting, completing, or reordering tasks.
- Backend/API, authentication, multi-user support.

## 11. Acceptance Verification

1. Open the page → empty task list renders.
2. Type "Buy groceries" and submit → no error, task appears in the list.
3. Reload the page → the task titled "Buy groceries" still appears in the list.
4. Submit with an empty title → inline error shown, nothing added to the list.
