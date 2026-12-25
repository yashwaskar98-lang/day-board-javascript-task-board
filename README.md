# Day Board – Interactive Task Board

**Live demo:** https://yashwaskar98-lang.github.io/day-board-javascript-task-board/

A responsive to-do board built with semantic HTML, CSS and plain JavaScript for Workora Web Development Task 3.

## Features

- Add tasks with validation and whitespace cleanup.
- Edit tasks with Enter to save and Escape to cancel.
- Mark tasks as complete or active.
- Delete individual tasks and clear all completed tasks.
- Filter the board by All, Active and Done.
- Save tasks in browser `localStorage`; tasks remain after refresh.
- Accessible labels, live status messages, keyboard focus styles and safe `textContent` rendering.
- Filter state is reflected in the URL hash.

## Technologies

HTML5, CSS3 and vanilla JavaScript ES modules. No external packages are required.

## Run locally

Requires Node.js 20 or newer.

```bash
node serve.mjs
```

Open http://localhost:8080 in your browser.

## Run validation

```bash
node check.mjs
```

The supplied Workora validation program passes all 26 checks.

## Publish with GitHub Pages

1. Create a public repository named `day-board-javascript-task-board`.
2. Upload all files in this folder to the repository root.
3. Open **Settings → Pages**.
4. Select **Deploy from a branch**, branch `main`, folder `/(root)`, then save.
5. Wait for GitHub Pages to finish publishing.
6. Open the live demo and repository in an incognito window.

## Screenshot

After publishing, capture a screenshot of the working board and save it in this folder as `screenshot.png`. Then add it here:

```markdown
![Day Board screenshot](screenshot.png)
```

## What I learned

I practised DOM manipulation with `document.createElement`, event handling and event delegation, immutable array updates, filtering, JSON serialization, browser `localStorage`, input validation and accessible keyboard interactions.

## Privacy

Tasks are saved only in the current browser's local storage. They are not uploaded to a server.
