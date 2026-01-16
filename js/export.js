/**
 * Export Module
 * Handles SVG export and download functionality
 */

import { generateSVGString } from './renderer.js';

/**
 * Download SVG file
 */
export function downloadSVG(state) {
    const svgString = generateSVGString(
        state,
        state.exportWidth,
        state.exportHeight,
        state.includeBackground
    );

    // Create blob
    const blob = new Blob([svgString], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);

    // Create download link
    const link = document.createElement('a');
    link.href = url;
    link.download = `hoberman-sphere-${Date.now()}.svg`;

    // Trigger download
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // Clean up
    URL.revokeObjectURL(url);
}

/**
 * Copy SVG to clipboard
 */
export async function copySVGToClipboard(state) {
    const svgString = generateSVGString(
        state,
        state.exportWidth,
        state.exportHeight,
        state.includeBackground
    );

    try {
        await navigator.clipboard.writeText(svgString);
        return true;
    } catch (err) {
        console.error('Failed to copy SVG to clipboard:', err);
        return false;
    }
}
