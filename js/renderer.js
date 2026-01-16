/**
 * SVG Renderer for Hoberman Sphere
 * Handles all SVG generation and DOM updates
 */

import { generateHobermanSphere, getDepthOpacity } from './geometry.js';

const SVG_NS = 'http://www.w3.org/2000/svg';

/**
 * Get dash array based on pattern name
 */
function getDashArray(pattern, strokeWidth) {
    switch (pattern) {
        case 'dashed':
            return `${strokeWidth * 4} ${strokeWidth * 2}`;
        case 'dotted':
            return `${strokeWidth} ${strokeWidth * 2}`;
        default:
            return 'none';
    }
}

/**
 * Lighten or darken a hex color
 */
function adjustColor(hex, amount) {
    // Remove # if present
    hex = hex.replace('#', '');

    // Parse RGB
    let r = parseInt(hex.substring(0, 2), 16);
    let g = parseInt(hex.substring(2, 4), 16);
    let b = parseInt(hex.substring(4, 6), 16);

    // Adjust
    r = Math.max(0, Math.min(255, r + amount));
    g = Math.max(0, Math.min(255, g + amount));
    b = Math.max(0, Math.min(255, b + amount));

    // Convert back to hex
    return '#' + [r, g, b].map(x => x.toString(16).padStart(2, '0')).join('');
}

/**
 * Create an SVG line element
 */
function createLine(x1, y1, x2, y2, style) {
    const line = document.createElementNS(SVG_NS, 'line');
    line.setAttribute('x1', x1);
    line.setAttribute('y1', y1);
    line.setAttribute('x2', x2);
    line.setAttribute('y2', y2);
    line.setAttribute('stroke', style.stroke);
    line.setAttribute('stroke-width', style.strokeWidth);
    line.setAttribute('stroke-opacity', style.strokeOpacity);
    line.setAttribute('stroke-linecap', style.lineCap);
    line.setAttribute('stroke-linejoin', style.lineJoin);

    if (style.dashArray !== 'none') {
        line.setAttribute('stroke-dasharray', style.dashArray);
    }

    return line;
}

/**
 * Create an SVG circle element for hubs
 */
function createHub(x, y, radius, style) {
    const circle = document.createElementNS(SVG_NS, 'circle');
    circle.setAttribute('cx', x);
    circle.setAttribute('cy', y);
    circle.setAttribute('r', radius);
    circle.setAttribute('fill', style.fill);
    circle.setAttribute('fill-opacity', style.fillOpacity);
    return circle;
}

/**
 * Main render function
 */
export function render(state, container) {
    // Clear existing content
    container.innerHTML = '';

    // Generate sphere geometry
    const { elements, hubs } = generateHobermanSphere({
        expansion: state.expansion / 100,
        greatCircles: state.greatCircles,
        segments: state.segments,
        radius: state.radius,
        strutAngle: state.strutAngle,
        rotationX: state.rotationX,
        rotationY: state.rotationY,
        rotationZ: state.rotationZ,
        perspective: state.perspective,
        centerX: 400,
        centerY: 400
    });

    // Calculate dash array
    const dashArray = getDashArray(state.dashPattern, state.strokeWidth);

    // Render struts
    elements.forEach(element => {
        if (element.type === 'strut') {
            // Calculate depth-based opacity
            const depthOpacity = getDepthOpacity(element.z, state.radius, state.depthShading);
            const finalOpacity = (state.strokeOpacity / 100) * depthOpacity;

            // Optionally adjust color based on depth
            let strokeColor = state.strokeColor;
            if (state.depthShading) {
                const colorAdjust = Math.round((1 - depthOpacity) * -60);
                strokeColor = adjustColor(state.strokeColor, colorAdjust);
            }

            const line = createLine(
                element.start.x,
                element.start.y,
                element.end.x,
                element.end.y,
                {
                    stroke: strokeColor,
                    strokeWidth: state.strokeWidth * (state.depthShading ? (0.7 + depthOpacity * 0.3) : 1),
                    strokeOpacity: finalOpacity,
                    lineCap: state.lineCap,
                    lineJoin: state.lineJoin,
                    dashArray: dashArray
                }
            );

            container.appendChild(line);
        }
    });

    // Render hubs if enabled
    if (state.showHubs && state.hubSize > 0) {
        hubs.forEach(hub => {
            const depthOpacity = getDepthOpacity(hub.z, state.radius, state.depthShading);

            let hubColor = state.hubColor;
            if (state.depthShading) {
                const colorAdjust = Math.round((1 - depthOpacity) * -60);
                hubColor = adjustColor(state.hubColor, colorAdjust);
            }

            const circle = createHub(
                hub.position.x,
                hub.position.y,
                state.hubSize * (state.depthShading ? (0.7 + depthOpacity * 0.3) : 1),
                {
                    fill: hubColor,
                    fillOpacity: depthOpacity
                }
            );

            container.appendChild(circle);
        });
    }
}

/**
 * Generate SVG string for export
 */
export function generateSVGString(state, width, height, includeBackground) {
    // Create a temporary container
    const tempContainer = document.createElementNS(SVG_NS, 'g');

    // Calculate scale factor
    const scaleX = width / 800;
    const scaleY = height / 800;
    const scale = Math.min(scaleX, scaleY);

    // Generate sphere geometry with scaled dimensions
    const { elements, hubs } = generateHobermanSphere({
        expansion: state.expansion / 100,
        greatCircles: state.greatCircles,
        segments: state.segments,
        radius: state.radius * scale,
        strutAngle: state.strutAngle,
        rotationX: state.rotationX,
        rotationY: state.rotationY,
        rotationZ: state.rotationZ,
        perspective: state.perspective * scale,
        centerX: width / 2,
        centerY: height / 2
    });

    const dashArray = getDashArray(state.dashPattern, state.strokeWidth * scale);

    // Build SVG content
    let svgContent = '';

    // Add background if requested
    if (includeBackground) {
        svgContent += `<rect width="${width}" height="${height}" fill="${state.backgroundColor}"/>`;
    }

    // Add struts
    elements.forEach(element => {
        if (element.type === 'strut') {
            const depthOpacity = getDepthOpacity(element.z, state.radius * scale, state.depthShading);
            const finalOpacity = (state.strokeOpacity / 100) * depthOpacity;

            let strokeColor = state.strokeColor;
            if (state.depthShading) {
                const colorAdjust = Math.round((1 - depthOpacity) * -60);
                strokeColor = adjustColor(state.strokeColor, colorAdjust);
            }

            const strokeWidth = state.strokeWidth * scale * (state.depthShading ? (0.7 + depthOpacity * 0.3) : 1);

            svgContent += `<line x1="${element.start.x.toFixed(2)}" y1="${element.start.y.toFixed(2)}" x2="${element.end.x.toFixed(2)}" y2="${element.end.y.toFixed(2)}" stroke="${strokeColor}" stroke-width="${strokeWidth.toFixed(2)}" stroke-opacity="${finalOpacity.toFixed(3)}" stroke-linecap="${state.lineCap}" stroke-linejoin="${state.lineJoin}"${dashArray !== 'none' ? ` stroke-dasharray="${dashArray}"` : ''}/>`;
        }
    });

    // Add hubs
    if (state.showHubs && state.hubSize > 0) {
        hubs.forEach(hub => {
            const depthOpacity = getDepthOpacity(hub.z, state.radius * scale, state.depthShading);

            let hubColor = state.hubColor;
            if (state.depthShading) {
                const colorAdjust = Math.round((1 - depthOpacity) * -60);
                hubColor = adjustColor(state.hubColor, colorAdjust);
            }

            const r = state.hubSize * scale * (state.depthShading ? (0.7 + depthOpacity * 0.3) : 1);

            svgContent += `<circle cx="${hub.position.x.toFixed(2)}" cy="${hub.position.y.toFixed(2)}" r="${r.toFixed(2)}" fill="${hubColor}" fill-opacity="${depthOpacity.toFixed(3)}"/>`;
        });
    }

    // Build complete SVG
    const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">
${svgContent}
</svg>`;

    return svg;
}
