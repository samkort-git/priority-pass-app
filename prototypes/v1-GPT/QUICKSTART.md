# Quickstart: Run the Prototype

## Option A — VS Code "Live Server" (one-click)
1. Open the folder `priority-pass-taxi-integration` in VS Code.
2. Install the extension **Live Server** by Ritwick Dey.
3. In the Explorer, open `prototype/index.html`, then right‑click anywhere in the editor and choose **Open with Live Server**.
4. Your browser opens at something like `http://127.0.0.1:5500/prototype/index.html`.

## Option B — VS Code "Live Preview" (Microsoft)
1. Install the extension **Live Preview** (by Microsoft).
2. Open `prototype/index.html`, click **Show Preview** in the top‑right or use the command palette **Open with Live Preview**.

## Option C — Simple local web server
- **Node.js** (no install of packages required):
  ```bash
  npx serve ./prototype -l 5173
  ```
  Then open http://localhost:5173

- **Python 3**:
  ```bash
  python -m http.server 5173 --directory ./prototype
  ```
  Then open http://localhost:5173

## Notes
- This prototype uses **CDNs** for React and Tailwind. Make sure you are **online** and your network does not block `cdn.jsdelivr.net` or `cdn.tailwindcss.com`.
- If you see a blank page, open **DevTools → Console**; common issues:
  - *ReferenceError React is not defined*: ensure the React scripts loaded (try a refresh). We use **defer**, so the order is preserved.
  - *Blocked by a Content Security Policy*: try the local server options above (A, B, or C) rather than opening the file directly (`file://`).

## Smoke test
Open DevTools Console and run:
```js
typeof React === "object" && typeof ReactDOM === "object"
```
If you get `true`, CDNs loaded correctly.
