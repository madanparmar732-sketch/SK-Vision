# SK Vision • Spatial workspace

Independent browser edition based on https://github.com/Sudhakaran7/SK-Vision (main, 17 Dec 2026). Original MIT license retained. Modified interface, renderer scheduling, gesture pipeline and input handling. No Apple affiliation.

## Run
Extract the entire ZIP. Windows with Python 3 installed can run Start-Windows.bat. If the page opens before the server, refresh once. On other computers run `python3 -m http.server 8723 --bind 127.0.0.1` in this folder, then open http://127.0.0.1:8723/ in a modern browser. Stop with Ctrl+C. Opening index.html directly cannot load modules and workers.

For phones, deploy the contents of this folder at an HTTPS static host, e.g. GitHub Pages. Keep vendor/ and .nojekyll. Serve .mjs as JavaScript and .wasm as application/wasm. Use the full browser, not an in-app preview. A LAN HTTP address usually blocks camera access.

## Controls
- Controls → Hand stability defaults to Steady. Strong suppresses more tremor, Light allows finer motions and Off uses raw pointing. The choice is saved locally. Pinch movement is measured relative to the grip, and Air draw uses a smaller dead zone.
- Explore with touch skips camera and motion. Start with camera requests motion where required and prefers the rear camera. A bright, uncluttered room helps tracking.
- Dock from left to right opens apps, arranges visible windows, toggles the rear torch, pauses or resumes hands in camera mode, opens Guide and opens Controls. In YouTube paste a link and tap Load. Use Open for the external site or Float for a spatial window. Some services block embedding or require a direct tap in Touch mode.
- Move with the bottom bar and resize with its diagonal handle. Lock blocks manual movement and resizing. Center explicitly rearranges windows. Use the focus button to isolate an app or × to hide it. Open Guide to practice. The dock is touch only. Tap Apps to open or hide the launcher. Palms never open the launcher. Select an icon by pointing with thumb and index apart for a moment, then pinch once. Point + hold is optional and starts off. The Room to Space slider adjusts the background. Pinch to select, hold and move to drag. Enable Hands: 2 in Controls for two-hand resize. Motion starts off. Enable it in Controls to anchor windows by rotation. Air draw also works with touch. Use Controls to remove objects, clear drawings or pause hands via Game mode.
- The status chip shows UI fps. Open Controls for tracking fps and latest frame processing time. UI fps measures animation callbacks per second. Tracking fps counts completed hand detections per second including empty results. They are independent. A single pending frame prevents queued inference. Tracking uses one hand by default and a 352px input limit (416px for two hands). Android tries GPU inference and falls back to CPU. Display speed follows the browser refresh rate.
- This is rotation-based camera overlay, without depth sensing, positional SLAM, eye tracking or stereoscopic output. Desktop camera direction and handedness vary. Swap hands in Controls as needed.
- The local model processes frames on device. Weather requests location and sends coordinates to Open-Meteo when opened. Layout and URLs can persist in browser storage. Clear site data to remove them. Media, web, stocks and casting use external services. Only cast with trusted peers. Snapshots use placeholders for embedded content.
- Test on target hardware before deployment. Check camera denial, rotation, pinch and release, two-hand resize, app switching, layout restoration, background/resume, and heat over a longer session.

## Bundled files
Three.js 0.160.0 and CSS3DRenderer MIT (vendor/LICENSE) from jsDelivr. MediaPipe Tasks Vision 0.10.14 JS/WASM from jsDelivr, Apache 2.0 (vendor/Apache-2.0.txt). Google Hand Landmarker float16 v1 model from https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task . Original cast.html included.
