import './style.css';
import {Map, View} from 'ol';
import TileLayer from 'ol/layer/Tile';
import VectorLayer from 'ol/layer/Vector';
import VectorSource from 'ol/source/Vector';
import OSM from 'ol/source/OSM';
import {Feature} from 'ol';
import {LineString} from 'ol/geom';
import {Style} from 'ol/style';
import {fromLonLat} from 'ol/proj';

// Create a pizza slice symbol on a small canvas
function createPizzaSliceCanvas() {
  const canvas = document.createElement('canvas');
  const size = 20;
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  
  const centerX = size / 2;
  const centerY = size / 2;
  const radius = size / 2 - 2;
  
  // Draw pizza slice (triangle with arc)
  ctx.beginPath();
  ctx.moveTo(centerX, centerY);
  ctx.arc(centerX, centerY, radius, -Math.PI / 4, Math.PI / 4);
  ctx.closePath();
  
  // Fill with pizza color
  ctx.fillStyle = '#FFA500';
  ctx.fill();
  
  // Add crust
  ctx.strokeStyle = '#8B4513';
  ctx.lineWidth = 2;
  ctx.stroke();
  
  // Add pepperoni dots
  ctx.fillStyle = '#FF0000';
  ctx.beginPath();
  ctx.arc(centerX + 3, centerY - 2, 2, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(centerX - 2, centerY + 3, 2, 0, Math.PI * 2);
  ctx.fill();
  
  return canvas;
}

const pizzaCanvas = createPizzaSliceCanvas();

// Custom renderer function that draws symbols along the line
function symbolAlongLineRenderer(coordinates, state) {
  const context = state.context;
  const pixelRatio = state.pixelRatio;
  const symbolSpacing = 20; // pixels between symbols
  
  // Coordinates are already in pixel space
  const pixelCoords = coordinates;
  
  // Calculate total length and place symbols
  let totalLength = 0;
  const segments = [];
  
  for (let i = 0; i < pixelCoords.length - 1; i++) {
    const [x1, y1] = pixelCoords[i];
    const [x2, y2] = pixelCoords[i + 1];
    const length = Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);
    segments.push({ start: [x1, y1], end: [x2, y2], length, startDist: totalLength });
    totalLength += length;
  }
  
  // Place symbols at regular intervals
  const numSymbols = Math.floor(totalLength / symbolSpacing);
  
  for (let i = 0; i <= numSymbols; i++) {
    const distance = i * symbolSpacing;
    
    // Find which segment this distance falls on
    let segment = null;
    for (const seg of segments) {
      if (distance >= seg.startDist && distance <= seg.startDist + seg.length) {
        segment = seg;
        break;
      }
    }
    
    if (!segment) continue;
    
    // Calculate position along segment
    const segmentDist = distance - segment.startDist;
    const t = segmentDist / segment.length;
    const x = segment.start[0] + (segment.end[0] - segment.start[0]) * t;
    const y = segment.start[1] + (segment.end[1] - segment.start[1]) * t;
    
    // Calculate angle of the line at this point
    const dx = segment.end[0] - segment.start[0];
    const dy = segment.end[1] - segment.start[1];
    const angle = Math.atan2(dy, dx);
    
    // Draw the symbol
    context.save();
    context.translate(x, y);
    context.rotate(angle);
    context.drawImage(pizzaCanvas, -pizzaCanvas.width / 2, -pizzaCanvas.height / 2);
    context.restore();
  }
}

// Create a LineString with a nice bend
const lineCoordinates = [
  fromLonLat([-100, 40]),
  fromLonLat([-95, 45]),
  fromLonLat([-85, 43]),
  fromLonLat([-75, 45])
];

const lineFeature = new Feature({
  geometry: new LineString(lineCoordinates)
});

// Apply style with custom renderer
lineFeature.setStyle(new Style({
  renderer: symbolAlongLineRenderer
}));

// Create vector layer
const vectorSource = new VectorSource({
  features: [lineFeature]
});

const vectorLayer = new VectorLayer({
  source: vectorSource
});

const map = new Map({
  target: 'map',
  layers: [
    new TileLayer({
      source: new OSM()
    }),
    vectorLayer
  ],
  view: new View({
    center: fromLonLat([-87.5, 43.5]),
    zoom: 6
  })
});
