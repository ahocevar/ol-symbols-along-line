# OpenLayers + Vite

This example demonstrates how the `ol` package can be used with [Vite](https://vitejs.dev/), and specifically shows how to render symbols along a line using a custom renderer.

## Getting Started

To get started, run the following (requires Node 14+):

    npx create-ol-app my-app --template vite

Then change into your new `my-app` directory and start a development server (available at http://localhost:5173):

    cd my-app
    npm start

To generate a build ready for production:

    npm run build

Then deploy the contents of the `dist` directory to your server.  You can also run `npm run serve` to serve the results of the `dist` directory for preview.

## Custom Renderer for Symbols Along a Line

This example demonstrates how to use a custom `renderer` function instead of traditional stroke styles to draw symbols along a line at regular intervals.

### Key Concepts

1. **Create a symbol** - Pre-render your symbol on a small canvas for efficient reuse
2. **Define a renderer function** - Takes `(coordinates, state)` as arguments where coordinates are already in pixel space
3. **Calculate positions** - Walk along the line segments to place symbols at fixed pixel intervals
4. **Rotate symbols** - Use `context.rotate()` to align each symbol with the line angle

### Example Code

```javascript
import {Style} from 'ol/style';

// Create your symbol once
const symbolCanvas = createMySymbol();

function symbolAlongLineRenderer(coordinates, state) {
  const context = state.context;
  const symbolSpacing = 40; // pixels between symbols
  
  // Coordinates are already in pixel space - no transformation needed
  // Calculate segment lengths and place symbols at regular intervals
  // Rotate each symbol to match the line angle
  
  context.save();
  context.translate(x, y);
  context.rotate(angle);
  context.drawImage(symbolCanvas, -symbolCanvas.width / 2, -symbolCanvas.height / 2);
  context.restore();
}

// Apply to a feature
feature.setStyle(new Style({
  renderer: symbolAlongLineRenderer
}));
```

See `main.js` for the complete implementation.
