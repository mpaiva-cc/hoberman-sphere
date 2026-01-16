/**
 * Presets Module
 * Defines preset configurations for quick styling
 */

const PHI = (1 + Math.sqrt(5)) / 2; // Golden ratio

export const presets = {
    default: {
        name: 'Default',
        description: 'Balanced 6-circle design, cyan stroke',
        settings: {
            // Geometry
            expansion: 50,
            greatCircles: 6,
            segments: 12,
            radius: 200,
            strutAngle: 142.62,
            hubSize: 4,

            // Projection
            rotationX: 15,
            rotationY: 30,
            rotationZ: 0,
            perspective: 800,

            // Animation
            animateExpansion: true,
            animateRotation: false,
            expansionSpeed: 1,
            rotationSpeed: 1,
            easing: 'ease-in-out',
            expansionMin: 20,
            expansionMax: 80,

            // Style
            strokeColor: '#00ffcc',
            strokeWidth: 2,
            strokeOpacity: 100,
            lineCap: 'round',
            lineJoin: 'round',
            dashPattern: 'none',
            hubColor: '#ff6600',
            showHubs: true,
            depthShading: true,

            // Export
            backgroundColor: '#0d0d0d',
            exportWidth: 800,
            exportHeight: 800,
            includeBackground: false
        }
    },

    minimal: {
        name: 'Minimal',
        description: 'Thin strokes, no hubs, subtle colors',
        settings: {
            expansion: 60,
            greatCircles: 4,
            segments: 10,
            radius: 180,
            strutAngle: 140,
            hubSize: 0,

            rotationX: 20,
            rotationY: 45,
            rotationZ: 0,
            perspective: 1000,

            animateExpansion: true,
            animateRotation: false,
            expansionSpeed: 0.8,
            rotationSpeed: 1,
            easing: 'ease-in-out',
            expansionMin: 40,
            expansionMax: 70,

            strokeColor: '#888888',
            strokeWidth: 1,
            strokeOpacity: 80,
            lineCap: 'round',
            lineJoin: 'round',
            dashPattern: 'none',
            hubColor: '#666666',
            showHubs: false,
            depthShading: true,

            backgroundColor: '#0a0a0a',
            exportWidth: 800,
            exportHeight: 800,
            includeBackground: false
        }
    },

    blueprint: {
        name: 'Blueprint',
        description: 'Blue on dark, technical look',
        settings: {
            expansion: 50,
            greatCircles: 6,
            segments: 12,
            radius: 200,
            strutAngle: 142.62,
            hubSize: 3,

            rotationX: 30,
            rotationY: 30,
            rotationZ: 0,
            perspective: 0, // Orthographic

            animateExpansion: false,
            animateRotation: true,
            expansionSpeed: 1,
            rotationSpeed: 0.5,
            easing: 'linear',
            expansionMin: 20,
            expansionMax: 80,

            strokeColor: '#4a9eff',
            strokeWidth: 1.5,
            strokeOpacity: 90,
            lineCap: 'butt',
            lineJoin: 'miter',
            dashPattern: 'none',
            hubColor: '#4a9eff',
            showHubs: true,
            depthShading: false,

            backgroundColor: '#0a1628',
            exportWidth: 800,
            exportHeight: 800,
            includeBackground: false
        }
    },

    neon: {
        name: 'Neon',
        description: 'Bright colors, glow effect via stroke',
        settings: {
            expansion: 65,
            greatCircles: 8,
            segments: 14,
            radius: 220,
            strutAngle: 145,
            hubSize: 5,

            rotationX: 10,
            rotationY: 20,
            rotationZ: 5,
            perspective: 600,

            animateExpansion: true,
            animateRotation: true,
            expansionSpeed: 1.2,
            rotationSpeed: 0.8,
            easing: 'ease-in-out',
            expansionMin: 30,
            expansionMax: 90,

            strokeColor: '#ff00ff',
            strokeWidth: 3,
            strokeOpacity: 100,
            lineCap: 'round',
            lineJoin: 'round',
            dashPattern: 'none',
            hubColor: '#00ff00',
            showHubs: true,
            depthShading: true,

            backgroundColor: '#000000',
            exportWidth: 800,
            exportHeight: 800,
            includeBackground: false
        }
    },

    wireframe: {
        name: 'Wireframe',
        description: 'White strokes, no fill, orthographic',
        settings: {
            expansion: 45,
            greatCircles: 6,
            segments: 12,
            radius: 200,
            strutAngle: 142.62,
            hubSize: 2,

            rotationX: 25,
            rotationY: 35,
            rotationZ: 0,
            perspective: 0, // Orthographic

            animateExpansion: false,
            animateRotation: false,
            expansionSpeed: 1,
            rotationSpeed: 1,
            easing: 'linear',
            expansionMin: 20,
            expansionMax: 80,

            strokeColor: '#ffffff',
            strokeWidth: 1,
            strokeOpacity: 70,
            lineCap: 'round',
            lineJoin: 'round',
            dashPattern: 'none',
            hubColor: '#ffffff',
            showHubs: true,
            depthShading: false,

            backgroundColor: '#1a1a1a',
            exportWidth: 800,
            exportHeight: 800,
            includeBackground: false
        }
    },

    golden: {
        name: 'Golden',
        description: 'Orange/gold tones, φ-based proportions',
        settings: {
            expansion: 50 * PHI % 100,
            greatCircles: 5, // Fibonacci-adjacent
            segments: 13, // Fibonacci
            radius: Math.round(200 * (PHI - 0.5)),
            strutAngle: 137.5, // Golden angle
            hubSize: 5,

            rotationX: 23,
            rotationY: 38,
            rotationZ: 0,
            perspective: 800,

            animateExpansion: true,
            animateRotation: true,
            expansionSpeed: 1 / PHI,
            rotationSpeed: 1 / PHI,
            easing: 'ease-in-out',
            expansionMin: 25,
            expansionMax: 75,

            strokeColor: '#ffaa00',
            strokeWidth: 2.5,
            strokeOpacity: 100,
            lineCap: 'round',
            lineJoin: 'round',
            dashPattern: 'none',
            hubColor: '#ff6600',
            showHubs: true,
            depthShading: true,

            backgroundColor: '#0f0a00',
            exportWidth: 800,
            exportHeight: 800,
            includeBackground: false
        }
    },

    dense: {
        name: 'Dense',
        description: '12 circles, 24 segments, detailed',
        settings: {
            expansion: 55,
            greatCircles: 12,
            segments: 24,
            radius: 250,
            strutAngle: 142.62,
            hubSize: 2,

            rotationX: 12,
            rotationY: 24,
            rotationZ: 0,
            perspective: 900,

            animateExpansion: true,
            animateRotation: true,
            expansionSpeed: 0.6,
            rotationSpeed: 0.4,
            easing: 'ease-in-out',
            expansionMin: 35,
            expansionMax: 75,

            strokeColor: '#00ccff',
            strokeWidth: 1,
            strokeOpacity: 80,
            lineCap: 'round',
            lineJoin: 'round',
            dashPattern: 'none',
            hubColor: '#00ffcc',
            showHubs: true,
            depthShading: true,

            backgroundColor: '#050a0f',
            exportWidth: 1200,
            exportHeight: 1200,
            includeBackground: false
        }
    },

    organic: {
        name: 'Organic',
        description: 'Soft colors, rounded caps, subtle depth',
        settings: {
            expansion: 70,
            greatCircles: 5,
            segments: 10,
            radius: 190,
            strutAngle: 150,
            hubSize: 6,

            rotationX: 18,
            rotationY: 25,
            rotationZ: 8,
            perspective: 700,

            animateExpansion: true,
            animateRotation: false,
            expansionSpeed: 0.5,
            rotationSpeed: 0.3,
            easing: 'ease-in-out',
            expansionMin: 50,
            expansionMax: 85,

            strokeColor: '#7faa8f',
            strokeWidth: 3,
            strokeOpacity: 90,
            lineCap: 'round',
            lineJoin: 'round',
            dashPattern: 'none',
            hubColor: '#aa8f7f',
            showHubs: true,
            depthShading: true,

            backgroundColor: '#0f1210',
            exportWidth: 800,
            exportHeight: 800,
            includeBackground: false
        }
    }
};

/**
 * Apply a preset to the state
 */
export function applyPreset(presetName, state) {
    const preset = presets[presetName];
    if (!preset) return false;

    Object.assign(state, preset.settings);
    return true;
}

/**
 * Get list of preset names
 */
export function getPresetNames() {
    return Object.keys(presets);
}
