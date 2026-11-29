# Build the updated Home Assistant panel before installing

The Python integration and TypeScript panel sources in this archive include the Spam & Filters work.

The prebuilt `custom_components/meshcore_chat/meshcore-chat-panel.js` bundle is the original bundle from the uploaded archive. This environment could not rebuild it because the npm registry was unreachable and the dependency installation remained incomplete. **Do not install this archive expecting the new tab to appear until you rebuild the panel.**

On a machine with Node.js/npm and network access:

```bash
cd frontend
npm ci
npm run build
```

The build writes the updated bundle to:

```text
custom_components/meshcore_chat/meshcore-chat-panel.js
```

Then install/copy the updated `custom_components/meshcore_chat/` directory to Home Assistant and reload/restart the integration as appropriate.

The Python files were syntax-checked. TypeScript sources were transpile-syntax checked. Full pytest and frontend build/test runs were not possible in the build environment because Home Assistant test dependencies were unavailable and npm package downloads could not resolve the registry.
