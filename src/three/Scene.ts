import * as THREE from 'three';

/**
 * Create a basic Three.js scene with common defaults
 */
export function createScene(): THREE.Scene {
    const scene = new THREE.Scene();
    return scene;
}

/**
 * Create a perspective camera with sensible defaults
 */
export function createCamera(
    fov = 75,
    aspect = window.innerWidth / window.innerHeight,
    near = 0.1,
    far = 1000
): THREE.PerspectiveCamera {
    const camera = new THREE.PerspectiveCamera(fov, aspect, near, far);
    camera.position.z = 5;
    return camera;
}

/**
 * Create a WebGL renderer with performance optimizations
 */
export function createRenderer(canvas?: HTMLCanvasElement): THREE.WebGLRenderer {
    const renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
    });

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    return renderer;
}

/**
 * Handle window resize for Three.js scenes
 */
export function handleResize(
    camera: THREE.PerspectiveCamera,
    renderer: THREE.WebGLRenderer
): void {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
}

/**
 * Clean up Three.js resources
 */
export function disposeScene(
    scene: THREE.Scene,
    renderer: THREE.WebGLRenderer
): void {
    scene.traverse((object) => {
        if (object instanceof THREE.Mesh) {
            object.geometry.dispose();
            if (Array.isArray(object.material)) {
                object.material.forEach((material) => material.dispose());
            } else {
                object.material.dispose();
            }
        }
    });

    renderer.dispose();
}

/**
 * Linear interpolation helper
 */
export function lerp(start: number, end: number, factor: number): number {
    return start + (end - start) * factor;
}
