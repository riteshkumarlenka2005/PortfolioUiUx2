import React, { useEffect, useRef, useMemo } from 'react';
import * as THREE from 'three';
import { useTheme } from '@/hooks/useTheme';
import { Theme } from '@/types';

interface ParticleBackgroundProps {
    className?: string;
}

const ParticleBackground: React.FC<ParticleBackgroundProps> = ({ className = '' }) => {
    const mountRef = useRef<HTMLDivElement>(null);
    const { theme } = useTheme();
    const materialRef = useRef<THREE.PointsMaterial | null>(null);

    // Determine particle count based on device performance
    const particleCount = useMemo(() => {
        if (typeof window === 'undefined') return 1000;
        // Reduce particles on mobile or low-end devices
        const isMobile = window.innerWidth < 768;
        const isLowEnd = navigator.hardwareConcurrency ? navigator.hardwareConcurrency < 4 : false;
        if (isMobile || isLowEnd) return 800;
        return 1500;
    }, []);

    useEffect(() => {
        if (!mountRef.current) return;

        const container = mountRef.current;

        // Scene setup
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(
            75,
            window.innerWidth / window.innerHeight,
            0.1,
            1000
        );
        const renderer = new THREE.WebGLRenderer({
            alpha: true,
            antialias: true,
            powerPreference: 'high-performance',
        });

        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        container.appendChild(renderer.domElement);

        // Particles
        const particlesGeometry = new THREE.BufferGeometry();
        const positions = new Float32Array(particleCount * 3);

        for (let i = 0; i < particleCount * 3; i++) {
            positions[i] = (Math.random() - 0.5) * 20;
        }

        particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

        const particlesMaterial = new THREE.PointsMaterial({
            size: 0.03,
            color: theme === Theme.DARK ? 0xffffff : 0x000000,
            transparent: true,
            opacity: 0.7,
            sizeAttenuation: true,
        });

        materialRef.current = particlesMaterial;

        const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
        scene.add(particlesMesh);

        camera.position.z = 5;

        // Mouse interaction
        let mouseX = 0;
        let mouseY = 0;
        let targetMouseX = 0;
        let targetMouseY = 0;

        const handleMouseMove = (event: MouseEvent) => {
            targetMouseX = (event.clientX / window.innerWidth - 0.5) * 2;
            targetMouseY = (event.clientY / window.innerHeight - 0.5) * 2;
        };

        document.addEventListener('mousemove', handleMouseMove, { passive: true });

        // Animation Loop
        let animationId: number;
        const clock = new THREE.Clock();

        const animate = () => {
            animationId = requestAnimationFrame(animate);

            const elapsedTime = clock.getElapsedTime();

            // Smooth mouse following
            mouseX += (targetMouseX - mouseX) * 0.05;
            mouseY += (targetMouseY - mouseY) * 0.05;

            // Gentle rotation
            particlesMesh.rotation.y = elapsedTime * 0.05;
            particlesMesh.rotation.x = elapsedTime * 0.03;

            // Subtle wave motion
            const positionArray = particlesGeometry.attributes.position.array as Float32Array;
            for (let i = 0; i < particleCount; i++) {
                const i3 = i * 3;
                const x = positionArray[i3];
                positionArray[i3 + 1] += Math.sin(elapsedTime + x * 0.5) * 0.001;
            }
            particlesGeometry.attributes.position.needsUpdate = true;

            // Camera parallax
            camera.position.x += (mouseX * 1.5 - camera.position.x) * 0.02;
            camera.position.y += (-mouseY * 1.5 - camera.position.y) * 0.02;
            camera.lookAt(scene.position);

            renderer.render(scene, camera);
        };

        animate();

        // Resize handler
        const handleResize = () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
            renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        };

        window.addEventListener('resize', handleResize, { passive: true });

        // Cleanup
        return () => {
            cancelAnimationFrame(animationId);
            window.removeEventListener('resize', handleResize);
            document.removeEventListener('mousemove', handleMouseMove);
            container.removeChild(renderer.domElement);
            particlesGeometry.dispose();
            particlesMaterial.dispose();
            renderer.dispose();
        };
    }, [particleCount]);

    // Update material color on theme change
    useEffect(() => {
        if (materialRef.current) {
            materialRef.current.color.setHex(theme === Theme.DARK ? 0xffffff : 0x000000);
        }
    }, [theme]);

    return (
        <div
            ref={mountRef}
            className={`absolute inset-0 z-0 pointer-events-none opacity-40 dark:opacity-50 ${className}`}
        />
    );
};

export default ParticleBackground;
