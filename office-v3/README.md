# BLACK OWL VIRTUAL OFFICE 3.0
## Implementation blueprint — professional asset engine
Status: starter architecture, not production. Current Office HQ remains unchanged.

### 1. Visual direction
Semi-realistic corporate cutaway: walnut desks, natural stone floor, acoustic wall panels, brass logo feature wall, ergonomic black chairs, fabric lounge, plants and believable office accessories. Four seated adult human avatars, natural proportions, existing role/outfit identities (Naboya dark suit/glasses; Yoga light shirt; Livia blazer; Naomi neutral blouse). Use original or licensed assets; likeness to real staff requires appropriate consent. Use open front/cutaway walls to retain the orbit view. Preserve the user's Black Owl logo.

### 2. Asset contract
| File under office-v3/assets | Content |
| --- | --- |
| office.glb | Room, furniture, wall branding and named interaction meshes |
| naboya.glb | Rigged, seated executive avatar |
| yoga.glb | Rigged, seated junior manager avatar |
| livia.glb | Rigged, seated supervisor avatar |
| naomi.glb | Rigged, seated staff avatar |

Export self-contained GLB 2.0, meters, Y-up, character facing +Z, origin at seated station floor, applied transforms, PBR materials. Adjust manifest position/scale/rotation to match actual assets; current coordinates are derived from legacy scene and are placeholders for alignment. Set GLB files in asset-manifest.json only after validation. Character clips: SeatedIdle, Typing, Presenting (optional except the first; presentation motion may require a dedicated standing position). Clips must actually exist and be compatible with each rig. No external texture requests. Current loader does not include Draco, Meshopt or KTX2 decoders; export uncompressed GLB first. Keep a license/attribution record for every asset; do not commit proprietary assets or real employee information into the public repo.

Hotspot node names: BO_PRESENTATION, BO_LIBRARY, BO_LOUNGE, BO_MONITOR_NABOYA, BO_MONITOR_YOGA, BO_MONITOR_LIVIA, BO_MONITOR_NAOMI. Use mesh descendants of those nodes. Existing action mapping: presentation -> Action Plan 2027 dialog; projecthub -> Projects; weeklymom -> Weekly MoM; planner -> Planner. Preview reports picks only; it does not execute production routes.

### 3. Architecture
- asset-manifest.json: asset paths, transforms, clip names, hotspot mapping.
- office-scene-loader.js: manifest validation, local GLB loading, staged load, disposal.
- office-characters.js: per-character animation mixer and crossfade.
- office-interactions.js: raycasting and named-node selection.
- preview.html / preview.js: isolated WebGL test lab, local file picker, orbit, zoom, animation test.
- vendor: official Three.js r160 GLTFLoader + BufferGeometryUtils, locally vendored with MIT license, matching existing Three.js r160.

### 4. How to test locally
1. Clone this branch: git clone --branch office-v3-asset-engine https://github.com/boyhcblackowl-coder/BlackOwl-TATM-PWA.git
2. Open repository folder. Run python -m http.server 8000.
3. Open http://localhost:8000/office-v3/preview.html in Chrome/Edge.
4. Supply all five GLBs using the local file inputs, or place them under assets and fill manifest paths. Load office assets.
5. Check orbit, zoom, face/clothing details, seated pose, pick hotspots and clips. The lab does not access Google, Asana or production data. File inputs are local; no upload occurs.
Without models the lab shows an honest missing-assets message, not fabricated replacement models.

### 5. Performance and rollout
Design targets (not measured): initial model payload <= 15 MB total, mobile 30 FPS where feasible, desktop 60 FPS where feasible, textures 1024-2048 px as appropriate, roughly <= 150k visible triangles initially. Optimize in Blender, bake ambient occlusion, atlas materials and evaluate compression only after adding matching decoders. Test laptop and phone, low memory and WebGL loss, reduced motion, asset reload and disposal. Preview per-file cap: 12 MB (local selections); total performance target is stricter than that cap.

Phase A: acquire licensed assets; verify export, geometry, visual fidelity, pose/clip and device performance in lab.
Phase B: integrate loaded scene into existing runOffice renderer, switch via feature flag and atomic readiness, preserve existing panel, routes, Google session, live Planner, presentation, chat, labels and legacy fallback. Replace procedural animation logic with AnimationMixer and keep demo versus real activity explicit. This adapter is NOT installed yet.
Phase C: stage actual browser QA, update service-worker cache with versioned assets (avoid unconditional large precache), verify existing interactions/Google access, then merge after user approval. Roll back using legacy scene and revert deployment if needed.

### 6. Acceptance
- Visual approval of a genuine rendered semi-realistic office (not concept image).
- Four rigged seated avatars with natural proportions and no desk/chair clipping.
- Hotspots and camera operate correctly; actual clips animate.
- Google, Planner, Weekly MoM, presentation and chat regression tests pass.
- No private data or credentials in public assets; licenses approved.
- Performance measured, production fallback tested.

## Shared room implementation preview
Open `office-v3/shared-room.html` after serving the repository. It builds a single 2x2 shared work area, separate meeting and lounge corners in the same room, with six types of CC0 furniture and four distinct rigged human source URLs (see ASSET-SOURCES.json). The user explicitly loads furniture and then human models. The latter are approximately 80 MB total before optimization. Browser requests omit credentials; models with external dependencies are rejected. Local GLB fallback is available. Human avatars are generic, and a sampled sit/stand pose and original clip are available; seated idle, typing, appearance and alignment remain subject to asset editing and QA. The preview links to existing workspace routes and presentation but does not replace the production office scene or access live data. The old office remains accessible. CDN binary downloads and actual WebGL rendering were not verified in the development environment.

### V3.1 asset reliability
Furniture loads automatically; human models remain opt-in because of their size. Successfully parsed public models are cached on-device using a separate Cache Storage key. Locally chosen files are not persisted. Hosted files under assets/<id>.glb are supported; if absent, the source CDN is tried. Updated desk and monitor URLs are from the provider's individual asset pages. Asset sources are public CC0 candidates, not yet production-approved; the browser must still verify pose, scale, materials, actual availability and performance. The existing Office HQ remains default. No new live activity connection was introduced.


## Office HQ integration — custom GLB team
- Existing Office HQ stays the default. Open the "Custom 3D Team · GLB integration" section below the room controls.
- Supply a shared room GLB and four self-contained, uncompressed GLBs with humanoid rigs, embedded `SeatedIdle` and `Typing` clips. These are not bundled yet. Maximum local GLB size is 12 MB each; recommended 1–4 MB per avatar. Files selected locally are not uploaded and are only used for the current mounted session.
- The default manifest contains empty asset paths and shared 2x2 seat transforms. The optional JSON override allows transforms and clip names to be calibrated for the actual model geometry. Hosted assets require approved license, asset files and non-null manifest paths.
- Required mesh-bearing node names: BO_PRESENTATION, BO_MEETING, BO_LIBRARY, BO_MONITOR_NABOYA, BO_MONITOR_YOGA, BO_MONITOR_LIVIA, BO_MONITOR_NAOMI. BO_LOUNGE is optional. Named hotspots retain the existing Planner, Weekly MoM, Project Hub and restricted presentation dialog.
- Load is atomic; the previous model remains on error. Restore existing office returns to the legacy scene. The existing profile cards, Google broker, Planner, demo task and camera controls stay mounted. Typing follows demo working state only, not actual staff activity.
- Stylized likeness target: Naboya black suit, white shirt, glasses; Yoga white shirt and dark trousers; Livia brown long hair and blazer; Naomi neat tied hair and cream blouse. No exact likeness, new mesh, new texture or animation asset is included in this patch.
- Real browser QA and visual approval are still mandatory before making a custom scene the default. Syntax and mocked adapter contract tests are not visual verification.
