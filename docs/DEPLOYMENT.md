# Deployment Guide

## Prerequisites

- Node.js 18+ and npm installed
- FTP client (e.g. [FileZilla](https://filezilla-project.org/)) or command-line `ftp`/`lftp`

---

## 1. Configure the base path (subdirectory deployments)

If the app is served from a subdirectory (e.g. `https://example.com/mahjong/`) rather than from the domain root, set the `base` option in `vite.config.ts` before building:

```ts
// vite.config.ts
export default defineConfig({
  plugins: [react()],
  base: '/mahjong/', // ← set to the subdirectory path
})
```

For a root deployment (`https://example.com/`) leave `base` unset or use `'/'`.

---

## 2. Build for production

```bash
npm run build
```

This type-checks the project and writes the optimised output to the `dist/` directory. The build is self-contained: everything under `dist/` is what needs to be uploaded.

To verify the build locally before uploading:

```bash
npm run preview
```

Open the URL printed in the terminal (usually `http://localhost:4173`) and confirm the app works as expected.

---

## 3. Upload via FTP

Upload the **contents** of `dist/` (not the `dist/` folder itself) to the target directory on the web server.

### Using FileZilla

1. Open FileZilla and connect to the server with your FTP credentials.
2. In the remote pane, navigate to the target directory (e.g. `/public_html/mahjong/`).
3. In the local pane, open the `dist/` folder.
4. Select all files and folders inside `dist/` and drag them to the remote pane.
5. Wait for all transfers to complete.

### Using `lftp` (command line)

```bash
lftp -u <user>,<password> ftp://<host> <<'EOF'
cd /public_html/mahjong
lcd dist
mirror --reverse --delete --verbose
bye
EOF
```

The `--delete` flag removes remote files that no longer exist locally, keeping the server in sync with the build.

---

## 4. Verify the deployment

1. Open the deployed URL in a browser.
2. Hard-refresh (`Ctrl+Shift+R` / `Cmd+Shift+R`) to bypass any cache.
3. Confirm the game loads, tiles render, and a new match can be started.
