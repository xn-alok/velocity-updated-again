# Velocity Driftz 2 — startup-fixed Android/Web project

## What was fixed
- The game JavaScript no longer executes before the Three.js library is available. This was the main startup failure: `THREE` could be undefined when the HTML was opened, so the rest of the game never initialized.
- Added a clear on-screen error if Three.js cannot be downloaded within 15 seconds.
- Added a second CDN fallback for Three.js.
- Included a root-level `index.html` for easier browser testing; the Android asset copy is kept in sync.

## Run in a browser
The project does not include the Three.js library file. For browser testing, keep an internet connection enabled so the page can load Three.js from jsDelivr or unpkg. Alternatively, download Three.js r160 as `three.min.js` and place it beside the root `index.html`.

For best results, serve the folder through a local web server rather than opening it as `file://`.

## Build Android APK on GitHub
1. Upload all files and folders to the root of a GitHub repository.
2. Keep `.github/workflows/build.yml` at that exact path.
3. Push to the `main` branch.
4. Open Actions and download the `Velocity-Driftz-2-APK` artifact after a successful build.
5. Extract it to get `app-debug.apk`.

The workflow downloads Three.js into `app/src/main/assets/` before building. The APK is a debug build for testing.


Runtime dependency: `three.min.js` is bundled in the project root and Android assets so the game can initialize without relying on a CDN/network connection.
