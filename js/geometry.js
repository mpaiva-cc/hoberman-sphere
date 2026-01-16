/**
 * Hoberman Sphere Geometry
 * Creates connected circular scissor rings that form a sphere
 */

const PHI = (1 + Math.sqrt(5)) / 2;

export function degToRad(deg) {
    return deg * Math.PI / 180;
}

export function radToDeg(rad) {
    return rad * 180 / Math.PI;
}

export function createRotationMatrix(rx, ry, rz) {
    const cosX = Math.cos(rx), sinX = Math.sin(rx);
    const cosY = Math.cos(ry), sinY = Math.sin(ry);
    const cosZ = Math.cos(rz), sinZ = Math.sin(rz);

    return [
        [cosY * cosZ, cosZ * sinX * sinY - cosX * sinZ, cosX * cosZ * sinY + sinX * sinZ],
        [cosY * sinZ, cosX * cosZ + sinX * sinY * sinZ, cosX * sinY * sinZ - cosZ * sinX],
        [-sinY, cosY * sinX, cosX * cosY]
    ];
}

export function rotatePoint(point, matrix) {
    return {
        x: matrix[0][0] * point.x + matrix[0][1] * point.y + matrix[0][2] * point.z,
        y: matrix[1][0] * point.x + matrix[1][1] * point.y + matrix[1][2] * point.z,
        z: matrix[2][0] * point.x + matrix[2][1] * point.y + matrix[2][2] * point.z
    };
}

export function projectPoint(point, perspective, centerX, centerY) {
    if (perspective <= 0) {
        return { x: point.x + centerX, y: point.y + centerY, z: point.z, scale: 1 };
    }
    const scale = perspective / (perspective + point.z);
    return {
        x: point.x * scale + centerX,
        y: point.y * scale + centerY,
        z: point.z,
        scale: scale
    };
}

/**
 * Apply rotation to transform a point from XY plane to a tilted great circle
 */
function tiltPoint(p, tiltX, tiltY, tiltZ) {
    // Rotate around X
    let x = p.x;
    let y = p.y * Math.cos(tiltX) - p.z * Math.sin(tiltX);
    let z = p.y * Math.sin(tiltX) + p.z * Math.cos(tiltX);

    // Rotate around Y
    let x2 = x * Math.cos(tiltY) + z * Math.sin(tiltY);
    let z2 = -x * Math.sin(tiltY) + z * Math.cos(tiltY);

    // Rotate around Z
    let x3 = x2 * Math.cos(tiltZ) - y * Math.sin(tiltZ);
    let y3 = x2 * Math.sin(tiltZ) + y * Math.cos(tiltZ);

    return { x: x3, y: y3, z: z2 };
}

/**
 * Generate a single Hoberman ring - a connected circular scissor mechanism
 *
 * The ring has three concentric circles of nodes:
 * - Outer nodes (expand outward)
 * - Pivot nodes (on the base circle)
 * - Inner nodes (contract inward)
 *
 * Scissor bars connect: outer[i] -> pivot[i] -> outer[i+1]
 *                       inner[i] -> pivot[i] -> inner[i+1]
 */
function generateHobermanRing(baseRadius, segments, expansion, tiltX, tiltY, tiltZ) {
    const struts = [];
    const pivots = [];
    const outerNodes = [];
    const innerNodes = [];

    const angleStep = (2 * Math.PI) / segments;

    // Expansion affects the spread between inner and outer rings
    // At expansion=0: inner and outer are close to pivot radius
    // At expansion=1: inner contracts, outer expands
    const spread = baseRadius * 0.15 * (0.2 + expansion * 0.8);
    const outerRadius = baseRadius + spread;
    const innerRadius = baseRadius - spread;

    // Generate all node positions first
    for (let i = 0; i < segments; i++) {
        const angle = i * angleStep;

        // Pivot nodes on the base circle (between outer nodes)
        const pivotAngle = angle + angleStep / 2;
        let pivot = {
            x: baseRadius * Math.cos(pivotAngle),
            y: baseRadius * Math.sin(pivotAngle),
            z: 0
        };
        pivot = tiltPoint(pivot, tiltX, tiltY, tiltZ);
        pivots.push(pivot);

        // Outer nodes
        let outer = {
            x: outerRadius * Math.cos(angle),
            y: outerRadius * Math.sin(angle),
            z: 0
        };
        outer = tiltPoint(outer, tiltX, tiltY, tiltZ);
        outerNodes.push(outer);

        // Inner nodes
        let inner = {
            x: innerRadius * Math.cos(angle),
            y: innerRadius * Math.sin(angle),
            z: 0
        };
        inner = tiltPoint(inner, tiltX, tiltY, tiltZ);
        innerNodes.push(inner);
    }

    // Create struts connecting the nodes
    for (let i = 0; i < segments; i++) {
        const nextI = (i + 1) % segments;
        const pivot = pivots[i];

        // Outer bar: outer[i] -> pivot[i] -> outer[i+1]
        struts.push({ start: outerNodes[i], end: pivot, type: 'bar' });
        struts.push({ start: pivot, end: outerNodes[nextI], type: 'bar' });

        // Inner bar: inner[i] -> pivot[i] -> inner[i+1]
        struts.push({ start: innerNodes[i], end: pivot, type: 'bar' });
        struts.push({ start: pivot, end: innerNodes[nextI], type: 'bar' });
    }

    return { struts, pivots, outerNodes, innerNodes };
}

/**
 * Get symmetric orientations for great circles
 * These create a balanced, symmetric sphere structure
 */
function getGreatCircleOrientations(count) {
    const orientations = [];

    if (count === 3) {
        // Three orthogonal great circles (like XY, XZ, YZ planes)
        orientations.push({ tiltX: 0, tiltY: 0, tiltZ: 0 });
        orientations.push({ tiltX: Math.PI / 2, tiltY: 0, tiltZ: 0 });
        orientations.push({ tiltX: 0, tiltY: Math.PI / 2, tiltZ: 0 });
    } else if (count === 4) {
        // Four great circles - tetrahedral symmetry
        orientations.push({ tiltX: 0, tiltY: 0, tiltZ: 0 });
        orientations.push({ tiltX: Math.PI / 3, tiltY: 0, tiltZ: 0 });
        orientations.push({ tiltX: Math.PI / 3, tiltY: 2 * Math.PI / 3, tiltZ: 0 });
        orientations.push({ tiltX: Math.PI / 3, tiltY: 4 * Math.PI / 3, tiltZ: 0 });
    } else if (count === 6) {
        // Six great circles - icosahedral arrangement (like a Hoberman sphere)
        // These are the 6 great circles of an icosidodecahedron
        const angle = Math.atan(1 / PHI); // ~31.7 degrees
        orientations.push({ tiltX: 0, tiltY: 0, tiltZ: 0 });
        orientations.push({ tiltX: Math.PI / 2, tiltY: 0, tiltZ: 0 });
        orientations.push({ tiltX: angle, tiltY: Math.PI / 5, tiltZ: 0 });
        orientations.push({ tiltX: angle, tiltY: 3 * Math.PI / 5, tiltZ: 0 });
        orientations.push({ tiltX: Math.PI - angle, tiltY: 2 * Math.PI / 5, tiltZ: 0 });
        orientations.push({ tiltX: Math.PI - angle, tiltY: 4 * Math.PI / 5, tiltZ: 0 });
    } else {
        // General case: distribute evenly using spherical coordinates
        for (let i = 0; i < count; i++) {
            // Use fibonacci sphere distribution for even spacing
            const y = 1 - (i / (count - 1)) * 2; // -1 to 1
            const radiusAtY = Math.sqrt(1 - y * y);
            const theta = PHI * i * Math.PI * 2;

            const tiltX = Math.acos(y);
            const tiltY = theta % (2 * Math.PI);

            orientations.push({ tiltX, tiltY, tiltZ: 0 });
        }
    }

    return orientations;
}

/**
 * Generate the complete Hoberman sphere
 */
export function generateHobermanSphere(params) {
    const {
        expansion = 0.5,
        greatCircles = 6,
        segments = 12,
        radius = 200,
        strutAngle = 142.62,
        rotationX = 15,
        rotationY = 30,
        rotationZ = 0,
        perspective = 800,
        centerX = 400,
        centerY = 400
    } = params;

    const elements = [];
    const hubs = [];

    const rotMatrix = createRotationMatrix(
        degToRad(rotationX),
        degToRad(rotationY),
        degToRad(rotationZ)
    );

    // Generate great circle rings with symmetric distribution
    // Use predefined orientations for symmetric arrangement
    const orientations = getGreatCircleOrientations(greatCircles);

    for (let c = 0; c < orientations.length; c++) {
        const { tiltX, tiltY, tiltZ } = orientations[c];

        const ring = generateHobermanRing(radius, segments, expansion, tiltX, tiltY, tiltZ);

        // Add struts
        ring.struts.forEach(strut => {
            const rotatedStart = rotatePoint(strut.start, rotMatrix);
            const rotatedEnd = rotatePoint(strut.end, rotMatrix);

            elements.push({
                type: 'strut',
                start: projectPoint(rotatedStart, perspective, centerX, centerY),
                end: projectPoint(rotatedEnd, perspective, centerX, centerY),
                z: (rotatedStart.z + rotatedEnd.z) / 2,
                circleIndex: c
            });
        });

        // Add pivot hubs
        ring.pivots.forEach(pivot => {
            const rotated = rotatePoint(pivot, rotMatrix);
            hubs.push({
                type: 'hub',
                position: projectPoint(rotated, perspective, centerX, centerY),
                z: rotated.z,
                hubType: 'pivot'
            });
        });

        // Add outer node hubs
        ring.outerNodes.forEach(node => {
            const rotated = rotatePoint(node, rotMatrix);
            hubs.push({
                type: 'hub',
                position: projectPoint(rotated, perspective, centerX, centerY),
                z: rotated.z,
                hubType: 'outer'
            });
        });

        // Add inner node hubs
        ring.innerNodes.forEach(node => {
            const rotated = rotatePoint(node, rotMatrix);
            hubs.push({
                type: 'hub',
                position: projectPoint(rotated, perspective, centerX, centerY),
                z: rotated.z,
                hubType: 'inner'
            });
        });
    }

    // Sort by depth
    elements.sort((a, b) => a.z - b.z);
    hubs.sort((a, b) => a.z - b.z);

    return { elements, hubs };
}

export function getDepthOpacity(z, radius, enabled = true) {
    if (!enabled) return 1;
    const normalized = (z + radius) / (2 * radius);
    return 0.3 + normalized * 0.7;
}
