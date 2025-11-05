# Copilot Instructions for ol-symbols-along-line

## Project Overview
This is a Vite-based OpenLayers demonstration project showing how to use the latest version of OpenLayers (`ol` package) with modern JavaScript tooling. The project uses a minimal, single-file architecture focused on simplicity and quick prototyping.

## Architecture & Structure

### Single-Entry Point Pattern
- **`main.js`**: The sole application entry point. All OpenLayers functionality is implemented here.
- **`index.html`**: Minimal HTML shell that mounts the map container and loads `main.js` as a module.
- **`style.css`**: Imports `ol/ol.css` and provides full-viewport map styling.

### OpenLayers Import Conventions
Always use named imports from specific OpenLayers modules rather than importing the entire library:
```javascript
import {Map, View} from 'ol';
import TileLayer from 'ol/layer/Tile';
import OSM from 'ol/source/OSM';
```

Never bundle the entire OpenLayers package - import only what you need for optimal tree-shaking.

## Development Workflow

### Running the Project
- **Development**: `npm start` - Starts Vite dev server at http://localhost:5173
- **Build**: `npm run build` - Creates production bundle in `dist/` with sourcemaps enabled
- **Preview**: `npm run serve` - Serves the built `dist/` directory for testing production builds

### Key Dependencies
- **OpenLayers (`ol`)**: Always uses the latest version (specified as `"latest"` in package.json)
- **Vite**: Modern build tool providing fast HMR and ES module support

## Project-Specific Conventions

### Map Configuration
- Map target is always `'map'` (matches the `#map` div in index.html)
- Default view center is `[0, 0]` (Web Mercator coordinates)
- Full viewport styling ensures map fills entire browser window

### Vite Configuration
- Sourcemaps are enabled in production builds (`vite.config.js`)
- No custom aliases or special build plugins - uses Vite defaults

### CSS Architecture
- Import OpenLayers styles first: `@import "node_modules/ol/ol.css"`
- Use absolute positioning for map container to ensure full-page coverage
- Reset browser margins to prevent scroll bars

## Adding Features

When extending this project with OpenLayers features:
1. Import additional OpenLayers modules as needed (layers, sources, controls, interactions)
2. Add them to the Map configuration or as map method calls in `main.js`
3. Test with `npm start` to verify HMR works correctly
4. Keep the single-file architecture unless complexity demands refactoring

## Common OpenLayers Patterns

- **Layers**: Create with `new LayerType({ source: new SourceType() })`
- **Coordinates**: Default projection is Web Mercator (EPSG:3857)
- **Styling**: Use OpenLayers style objects or functions for vector features
- **Events**: Listen to map and layer events with `.on('eventName', handler)`
