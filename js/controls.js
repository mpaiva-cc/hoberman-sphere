/**
 * Controls Module
 * Handles all UI controls and input bindings
 */

/**
 * Bind a slider and its corresponding number input
 */
function bindSliderInput(sliderId, valueId, onChange) {
    const slider = document.getElementById(sliderId);
    const valueInput = document.getElementById(valueId);

    if (!slider || !valueInput) return;

    slider.addEventListener('input', (e) => {
        const value = parseFloat(e.target.value);
        valueInput.value = value;
        onChange(value);
    });

    valueInput.addEventListener('change', (e) => {
        let value = parseFloat(e.target.value);
        const min = parseFloat(slider.min);
        const max = parseFloat(slider.max);

        // Clamp value
        value = Math.max(min, Math.min(max, value));
        e.target.value = value;
        slider.value = value;
        onChange(value);
    });
}

/**
 * Bind a color picker and its text input
 */
function bindColorInput(colorId, textId, onChange) {
    const colorInput = document.getElementById(colorId);
    const textInput = document.getElementById(textId);

    if (!colorInput || !textInput) return;

    colorInput.addEventListener('input', (e) => {
        const value = e.target.value;
        textInput.value = value;
        onChange(value);
    });

    textInput.addEventListener('change', (e) => {
        let value = e.target.value;
        // Ensure it's a valid hex color
        if (/^#[0-9A-Fa-f]{6}$/.test(value)) {
            colorInput.value = value;
            onChange(value);
        } else {
            // Reset to color picker value
            e.target.value = colorInput.value;
        }
    });
}

/**
 * Bind a checkbox
 */
function bindCheckbox(checkboxId, onChange) {
    const checkbox = document.getElementById(checkboxId);
    if (!checkbox) return;

    checkbox.addEventListener('change', (e) => {
        onChange(e.target.checked);
    });
}

/**
 * Bind a select dropdown
 */
function bindSelect(selectId, onChange) {
    const select = document.getElementById(selectId);
    if (!select) return;

    select.addEventListener('change', (e) => {
        onChange(e.target.value);
    });
}

/**
 * Setup collapsible sections
 */
function setupCollapsibleSections() {
    const sections = document.querySelectorAll('.control-section');

    sections.forEach(section => {
        const header = section.querySelector('.section-header');
        if (!header) return;

        header.addEventListener('click', () => {
            section.classList.toggle('collapsed');
        });
    });
}

/**
 * Update control values from state
 */
export function updateControlsFromState(state) {
    // Geometry
    setControlValue('expansion', state.expansion);
    setControlValue('great-circles', state.greatCircles);
    setControlValue('segments', state.segments);
    setControlValue('radius', state.radius);
    setControlValue('strut-angle', state.strutAngle);
    setControlValue('hub-size', state.hubSize);

    // Projection
    setControlValue('rotation-x', state.rotationX);
    setControlValue('rotation-y', state.rotationY);
    setControlValue('rotation-z', state.rotationZ);
    setControlValue('perspective', state.perspective);

    // Animation
    setCheckboxValue('animate-expansion', state.animateExpansion);
    setCheckboxValue('animate-rotation', state.animateRotation);
    setControlValue('expansion-speed', state.expansionSpeed);
    setControlValue('rotation-speed', state.rotationSpeed);
    setSelectValue('easing', state.easing);
    document.getElementById('expansion-min').value = state.expansionMin;
    document.getElementById('expansion-max').value = state.expansionMax;

    // Style
    setColorValue('stroke-color', state.strokeColor);
    setControlValue('stroke-width', state.strokeWidth);
    setControlValue('stroke-opacity', state.strokeOpacity);
    setSelectValue('line-cap', state.lineCap);
    setSelectValue('line-join', state.lineJoin);
    setSelectValue('dash-pattern', state.dashPattern);
    setColorValue('hub-color', state.hubColor);
    setCheckboxValue('show-hubs', state.showHubs);
    setCheckboxValue('depth-shading', state.depthShading);

    // Export
    document.getElementById('export-width').value = state.exportWidth;
    document.getElementById('export-height').value = state.exportHeight;
    setColorValue('background-color', state.backgroundColor);
    setCheckboxValue('include-background', state.includeBackground);
}

function setControlValue(id, value) {
    const slider = document.getElementById(id);
    const valueInput = document.getElementById(`${id}-value`);
    if (slider) slider.value = value;
    if (valueInput) valueInput.value = value;
}

function setColorValue(id, value) {
    const colorInput = document.getElementById(id);
    const textInput = document.getElementById(`${id}-text`);
    if (colorInput) colorInput.value = value;
    if (textInput) textInput.value = value;
}

function setCheckboxValue(id, value) {
    const checkbox = document.getElementById(id);
    if (checkbox) checkbox.checked = value;
}

function setSelectValue(id, value) {
    const select = document.getElementById(id);
    if (select) select.value = value;
}

/**
 * Initialize all controls
 */
export function initControls(state, onStateChange) {
    setupCollapsibleSections();

    // Geometry controls
    bindSliderInput('expansion', 'expansion-value', (v) => {
        state.expansion = v;
        onStateChange();
    });

    bindSliderInput('great-circles', 'great-circles-value', (v) => {
        state.greatCircles = v;
        onStateChange();
    });

    bindSliderInput('segments', 'segments-value', (v) => {
        state.segments = v;
        onStateChange();
    });

    bindSliderInput('radius', 'radius-value', (v) => {
        state.radius = v;
        onStateChange();
    });

    bindSliderInput('strut-angle', 'strut-angle-value', (v) => {
        state.strutAngle = v;
        onStateChange();
    });

    bindSliderInput('hub-size', 'hub-size-value', (v) => {
        state.hubSize = v;
        onStateChange();
    });

    // Projection controls
    bindSliderInput('rotation-x', 'rotation-x-value', (v) => {
        state.rotationX = v;
        onStateChange();
    });

    bindSliderInput('rotation-y', 'rotation-y-value', (v) => {
        state.rotationY = v;
        onStateChange();
    });

    bindSliderInput('rotation-z', 'rotation-z-value', (v) => {
        state.rotationZ = v;
        onStateChange();
    });

    bindSliderInput('perspective', 'perspective-value', (v) => {
        state.perspective = v;
        onStateChange();
    });

    // Animation controls
    bindCheckbox('animate-expansion', (v) => {
        state.animateExpansion = v;
    });

    bindCheckbox('animate-rotation', (v) => {
        state.animateRotation = v;
    });

    bindSliderInput('expansion-speed', 'expansion-speed-value', (v) => {
        state.expansionSpeed = v;
    });

    bindSliderInput('rotation-speed', 'rotation-speed-value', (v) => {
        state.rotationSpeed = v;
    });

    bindSelect('easing', (v) => {
        state.easing = v;
    });

    // Expansion range
    document.getElementById('expansion-min').addEventListener('change', (e) => {
        state.expansionMin = Math.max(0, Math.min(100, parseInt(e.target.value) || 0));
        e.target.value = state.expansionMin;
    });

    document.getElementById('expansion-max').addEventListener('change', (e) => {
        state.expansionMax = Math.max(0, Math.min(100, parseInt(e.target.value) || 100));
        e.target.value = state.expansionMax;
    });

    // Style controls
    bindColorInput('stroke-color', 'stroke-color-text', (v) => {
        state.strokeColor = v;
        onStateChange();
    });

    bindSliderInput('stroke-width', 'stroke-width-value', (v) => {
        state.strokeWidth = v;
        onStateChange();
    });

    bindSliderInput('stroke-opacity', 'stroke-opacity-value', (v) => {
        state.strokeOpacity = v;
        onStateChange();
    });

    bindSelect('line-cap', (v) => {
        state.lineCap = v;
        onStateChange();
    });

    bindSelect('line-join', (v) => {
        state.lineJoin = v;
        onStateChange();
    });

    bindSelect('dash-pattern', (v) => {
        state.dashPattern = v;
        onStateChange();
    });

    bindColorInput('hub-color', 'hub-color-text', (v) => {
        state.hubColor = v;
        onStateChange();
    });

    bindCheckbox('show-hubs', (v) => {
        state.showHubs = v;
        onStateChange();
    });

    bindCheckbox('depth-shading', (v) => {
        state.depthShading = v;
        onStateChange();
    });

    // Export controls
    document.getElementById('export-width').addEventListener('change', (e) => {
        state.exportWidth = Math.max(100, Math.min(4000, parseInt(e.target.value) || 800));
        e.target.value = state.exportWidth;
    });

    document.getElementById('export-height').addEventListener('change', (e) => {
        state.exportHeight = Math.max(100, Math.min(4000, parseInt(e.target.value) || 800));
        e.target.value = state.exportHeight;
    });

    bindColorInput('background-color', 'background-color-text', (v) => {
        state.backgroundColor = v;
        // Update canvas background
        document.getElementById('canvas-wrapper').style.backgroundColor = v;
    });

    bindCheckbox('include-background', (v) => {
        state.includeBackground = v;
    });
}
