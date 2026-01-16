# Hoberman Sphere Generator

An interactive web application for generating and exporting vector Hoberman sphere designs. Create beautiful, mathematically precise scissor-mechanism spheres with real-time 3D visualization and SVG export.

![Hoberman Sphere Generator](https://img.shields.io/badge/status-live-brightgreen) ![License](https://img.shields.io/badge/license-MIT-blue)

## What is a Hoberman Sphere?

A Hoberman sphere is a kinetic structure invented by Chuck Hoberman in 1995. It consists of interconnected scissor mechanisms arranged in great circles, allowing the sphere to smoothly expand and contract while maintaining its shape. The structure is based on the geometry of an icosidodecahedron, featuring 6 great circles that intersect at precise angles related to the golden ratio.

## Features

- **Real-time 3D Visualization** — Interactive SVG rendering with depth shading
- **25+ Adjustable Parameters** — Fine-tune geometry, projection, animation, and style
- **8 Visual Presets** — Quick-start configurations (Default, Minimal, Blueprint, Neon, Wireframe, Golden, Dense, Organic)
- **Symmetric View Controls** — Snap to mathematically precise viewing angles (Front, Top, Side, Isometric, Vertex, Edge)
- **Animation System** — Breathing expansion and auto-rotation with easing options
- **SVG Export** — Download designs at custom dimensions for use in design software
- **Dark Interface** — Professional UI with collapsible control panels
- **Zoom & Pan** — Navigate the canvas with mouse wheel and drag

## Controls

### Geometry
| Parameter | Description |
|-----------|-------------|
| Expansion | How open/closed the scissor mechanisms are (0-100%) |
| Great Circles | Number of interlocking rings (3-12) |
| Segments | Scissor units per ring (6-24) |
| Sphere Radius | Overall size of the sphere |
| Strut Angle | Angle at scissor pivot points |
| Hub Size | Size of connection point indicators |

### Projection
| Parameter | Description |
|-----------|-------------|
| Symmetric Views | Preset buttons for balanced viewing angles |
| Rotation X/Y/Z | Manual rotation control |
| Perspective | Depth perspective (0 = orthographic) |

### Animation
| Parameter | Description |
|-----------|-------------|
| Play/Pause | Toggle animation playback |
| Animate Expansion | Enable breathing in/out motion |
| Animate Rotation | Enable continuous spin |
| Speed | Animation speed multiplier |
| Easing | Animation curve (Linear, Ease In-Out, Bounce) |
| Expansion Range | Min/max bounds for breathing animation |

### Style
| Parameter | Description |
|-----------|-------------|
| Stroke Color | Line color |
| Stroke Width | Line thickness |
| Line Cap/Join | Stroke end and corner styles |
| Dash Pattern | Solid, dashed, or dotted lines |
| Hub Color | Color of connection points |
| Show Hubs | Toggle hub visibility |
| Depth Shading | Fade lines based on Z-depth |

### Export
| Parameter | Description |
|-----------|-------------|
| Export Width/Height | Output SVG dimensions |
| Background Color | Canvas background |
| Include Background | Embed background in exported SVG |

## Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `Space` | Play/Pause animation |
| `R` | Reset view |
| `+` / `-` | Zoom in/out |

## Usage

1. **Choose a preset** or start with default settings
2. **Adjust parameters** using the sidebar controls
3. **Select a symmetric view** for balanced visualization
4. **Play animation** to see the sphere in motion
5. **Export SVG** to download your design

## Local Development

No build step required. Simply serve the files with any static server:

```bash
# Using Python
python3 -m http.server 8080

# Using Node.js
npx serve

# Using PHP
php -S localhost:8080
```

Then open `http://localhost:8080` in your browser.

## Project Structure

```
hoberman-sphere/
├── index.html          # Main application
├── css/
│   └── styles.css      # Dark theme and layout
└── js/
    ├── app.js          # Main initialization
    ├── geometry.js     # Sphere mathematics
    ├── renderer.js     # SVG generation
    ├── controls.js     # UI bindings
    ├── animation.js    # Animation system
    ├── presets.js      # Visual presets
    └── export.js       # SVG export
```

## Technical Details

- **Pure vanilla JavaScript** — No frameworks or dependencies
- **SVG rendering** — Vector output for crisp scaling
- **Golden ratio geometry** — Authentic icosidodecahedron-based structure
- **Painter's algorithm** — Depth sorting for correct 3D layering

## Browser Support

Works in all modern browsers (Chrome, Firefox, Safari, Edge).

## License

MIT License — Free for personal and commercial use.

## Credits

Built with [Claude Code](https://claude.ai/code)
