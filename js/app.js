/**
 * Main Application
 * Initializes and coordinates all modules
 */

import { render } from './renderer.js';
import { initControls, updateControlsFromState } from './controls.js';
import { AnimationController } from './animation.js';
import { presets, applyPreset } from './presets.js';
import { downloadSVG } from './export.js';

// Application State
const state = {
    // Geometry
    expansion: 50,
    greatCircles: 6,
    segments: 12,
    radius: 200,
    strutAngle: 142.62,
    hubSize: 4,

    // Projection
    rotationX: 35.264,
    rotationY: 45,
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
    includeBackground: false,

    // View
    zoom: 100,
    panX: 0,
    panY: 0
};

// DOM Elements
let sphereGroup;
let canvasWrapper;
let svg;
let zoomLevelDisplay;

// Animation controller
let animationController;

// Render throttling
let renderPending = false;

/**
 * Main render function with throttling
 */
function requestRender() {
    if (renderPending) return;

    renderPending = true;
    requestAnimationFrame(() => {
        render(state, sphereGroup);
        renderPending = false;
    });
}

/**
 * Update zoom display and transform
 */
function updateZoom() {
    const scale = state.zoom / 100;
    sphereGroup.setAttribute('transform', `translate(${state.panX}, ${state.panY}) scale(${scale})`);
    sphereGroup.style.transformOrigin = '400px 400px';
    zoomLevelDisplay.textContent = `${state.zoom}%`;
}

/**
 * Setup canvas interactions (zoom, pan)
 */
function setupCanvasInteractions() {
    let isPanning = false;
    let startX, startY;
    let startPanX, startPanY;

    // Mouse wheel zoom
    canvasWrapper.addEventListener('wheel', (e) => {
        e.preventDefault();

        const delta = e.deltaY > 0 ? -10 : 10;
        state.zoom = Math.max(25, Math.min(400, state.zoom + delta));
        updateZoom();
    }, { passive: false });

    // Pan start
    canvasWrapper.addEventListener('mousedown', (e) => {
        isPanning = true;
        startX = e.clientX;
        startY = e.clientY;
        startPanX = state.panX;
        startPanY = state.panY;
        canvasWrapper.style.cursor = 'grabbing';
    });

    // Pan move
    document.addEventListener('mousemove', (e) => {
        if (!isPanning) return;

        const dx = e.clientX - startX;
        const dy = e.clientY - startY;

        state.panX = startPanX + dx;
        state.panY = startPanY + dy;
        updateZoom();
    });

    // Pan end
    document.addEventListener('mouseup', () => {
        if (isPanning) {
            isPanning = false;
            canvasWrapper.style.cursor = 'grab';
        }
    });

    // Touch support
    canvasWrapper.addEventListener('touchstart', (e) => {
        if (e.touches.length === 1) {
            isPanning = true;
            startX = e.touches[0].clientX;
            startY = e.touches[0].clientY;
            startPanX = state.panX;
            startPanY = state.panY;
        }
    }, { passive: true });

    canvasWrapper.addEventListener('touchmove', (e) => {
        if (!isPanning || e.touches.length !== 1) return;

        const dx = e.touches[0].clientX - startX;
        const dy = e.touches[0].clientY - startY;

        state.panX = startPanX + dx;
        state.panY = startPanY + dy;
        updateZoom();
    }, { passive: true });

    canvasWrapper.addEventListener('touchend', () => {
        isPanning = false;
    });

    // Zoom buttons
    document.getElementById('zoom-in').addEventListener('click', () => {
        state.zoom = Math.min(400, state.zoom + 25);
        updateZoom();
    });

    document.getElementById('zoom-out').addEventListener('click', () => {
        state.zoom = Math.max(25, state.zoom - 25);
        updateZoom();
    });

    document.getElementById('reset-view').addEventListener('click', () => {
        state.zoom = 100;
        state.panX = 0;
        state.panY = 0;
        updateZoom();
    });
}

/**
 * Setup preset selector
 */
function setupPresets() {
    const presetSelect = document.getElementById('preset-select');

    presetSelect.addEventListener('change', (e) => {
        const presetName = e.target.value;
        if (applyPreset(presetName, state)) {
            updateControlsFromState(state);
            document.getElementById('canvas-wrapper').style.backgroundColor = state.backgroundColor;
            requestRender();
        }
    });
}

/**
 * Symmetric view angles for a Hoberman sphere
 * These provide balanced, symmetric views of the structure
 */
const viewPresets = {
    front: { x: 0, y: 0, z: 0 },           // Looking straight at XY plane
    top: { x: 90, y: 0, z: 0 },            // Looking down from above
    side: { x: 0, y: 90, z: 0 },           // Looking from the side
    iso: { x: 35.264, y: 45, z: 0 },       // Isometric view (arctan(1/√2))
    vertex: { x: 20.905, y: 45, z: 0 },    // Looking at a vertex (golden angle)
    edge: { x: 31.7, y: 58, z: 0 }         // Looking at an edge
};

/**
 * Setup view preset buttons
 */
function setupViewPresets() {
    const viewButtons = document.querySelectorAll('.view-btn');

    viewButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const viewName = btn.dataset.view;
            const view = viewPresets[viewName];

            if (view) {
                state.rotationX = view.x;
                state.rotationY = view.y;
                state.rotationZ = view.z;

                // Update sliders
                document.getElementById('rotation-x').value = view.x;
                document.getElementById('rotation-x-value').value = view.x;
                document.getElementById('rotation-y').value = view.y;
                document.getElementById('rotation-y-value').value = view.y;
                document.getElementById('rotation-z').value = view.z;
                document.getElementById('rotation-z-value').value = view.z;

                // Update active state
                viewButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                requestRender();
            }
        });
    });
}

/**
 * Setup export button
 */
function setupExport() {
    document.getElementById('export-btn').addEventListener('click', () => {
        downloadSVG(state);
    });
}

/**
 * Setup help modal
 */
function setupHelpModal() {
    const helpBtn = document.getElementById('help-btn');
    const helpModal = document.getElementById('help-modal');
    const closeBtn = helpModal.querySelector('.modal-close');

    helpBtn.addEventListener('click', () => {
        helpModal.style.display = 'flex';
    });

    closeBtn.addEventListener('click', () => {
        helpModal.style.display = 'none';
    });

    helpModal.addEventListener('click', (e) => {
        if (e.target === helpModal) {
            helpModal.style.display = 'none';
        }
    });

    // Escape key closes modal
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && helpModal.style.display !== 'none') {
            helpModal.style.display = 'none';
        }
    });
}

/**
 * Setup keyboard shortcuts
 */
function setupKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
        // Don't trigger shortcuts when typing in inputs
        if (document.activeElement.tagName === 'INPUT' ||
            document.activeElement.tagName === 'TEXTAREA' ||
            document.activeElement.tagName === 'SELECT') {
            return;
        }

        switch (e.key.toLowerCase()) {
            case 'r':
                // Reset view
                state.zoom = 100;
                state.panX = 0;
                state.panY = 0;
                updateZoom();
                break;

            case '+':
            case '=':
                // Zoom in
                state.zoom = Math.min(400, state.zoom + 25);
                updateZoom();
                break;

            case '-':
                // Zoom out
                state.zoom = Math.max(25, state.zoom - 25);
                updateZoom();
                break;
        }
    });
}

/**
 * Initialize application
 */
function init() {
    // Get DOM elements
    sphereGroup = document.getElementById('sphere-group');
    canvasWrapper = document.getElementById('canvas-wrapper');
    svg = document.getElementById('sphere-canvas');
    zoomLevelDisplay = document.getElementById('zoom-level');

    // Set initial background
    canvasWrapper.style.backgroundColor = state.backgroundColor;

    // Initialize controls
    initControls(state, requestRender);

    // Initialize animation controller
    animationController = new AnimationController(state, requestRender);

    // Setup other interactions
    setupCanvasInteractions();
    setupPresets();
    setupViewPresets();
    setupExport();
    setupHelpModal();
    setupKeyboardShortcuts();

    // Initial render
    requestRender();

    console.log('Hoberman Sphere Generator initialized');
}

// Start application when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
