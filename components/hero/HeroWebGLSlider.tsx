"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { expoOut, loadImage } from "./hero-transition";

const VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

// Same sampling model as the LSCE reference: full-bleed stretch, no object-cover crop.
const FRAGMENT_SHADER = `
  varying vec2 vUv;
  uniform sampler2D texture1;
  uniform sampler2D texture2;
  uniform sampler2D disp;
  uniform float dispFactor;
  uniform float effectFactor;
  uniform float isTransitioning;

  void main() {
    vec2 uv = vUv;

    if (isTransitioning < 0.5) {
      gl_FragColor = texture2D(texture1, uv);
      return;
    }

    vec4 displacement = texture2D(disp, uv);
    float strength = displacement.r * effectFactor;

    vec2 fromUv = vec2(uv.x + dispFactor * strength, uv.y);
    vec2 toUv = vec2(uv.x - (1.0 - dispFactor) * strength, uv.y);

    vec4 fromTex = texture2D(texture1, fromUv);
    vec4 toTex = texture2D(texture2, toUv);

    gl_FragColor = mix(fromTex, toTex, dispFactor);
  }
`;

type TransitionState = {
  from: number;
  to: number;
  delayUntil: number;
  animStart: number;
};

type HeroWebGLSliderProps = {
  images: string[];
  activeIndex: number;
  targetIndex: number | null;
  onTransitionEnd: () => void;
  intensity?: number;
  durationMs?: number;
};

export default function HeroWebGLSlider({
  images,
  activeIndex,
  targetIndex,
  onTransitionEnd,
  intensity = 1,
  durationMs = 1600,
}: HeroWebGLSliderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const onTransitionEndRef = useRef(onTransitionEnd);
  onTransitionEndRef.current = onTransitionEnd;

  const texturesRef = useRef<THREE.Texture[]>([]);
  const materialRef = useRef<THREE.ShaderMaterial | null>(null);
  const sceneRef = useRef<{
    renderer: THREE.WebGLRenderer;
    camera: THREE.OrthographicCamera;
    mesh: THREE.Mesh;
  } | null>(null);
  const animationRef = useRef(0);
  const transitionRef = useRef<TransitionState | null>(null);
  const activeIndexRef = useRef(activeIndex);
  activeIndexRef.current = activeIndex;

  const setSlideUniforms = (index: number) => {
    const material = materialRef.current;
    const textures = texturesRef.current;
    if (!material || !textures[index]) return;

    material.uniforms.isTransitioning.value = 0;
    material.uniforms.dispFactor.value = 0;
    material.uniforms.texture1.value = textures[index];
    material.uniforms.texture2.value = textures[index];
  };

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let disposed = false;

    const setup = async () => {
      const loaded = await Promise.all(images.map((src) => loadImage(src)));
      const dispEl = await loadImage("/displacement-map.png");
      if (disposed) return;

      const width = container.clientWidth;
      const height = container.clientHeight;

      const textures = loaded.map((image) => {
        const texture = new THREE.Texture(image);
        texture.minFilter = THREE.LinearFilter;
        texture.magFilter = THREE.LinearFilter;
        texture.generateMipmaps = false;
        texture.needsUpdate = true;
        return texture;
      });
      texturesRef.current = textures;

      const dispTexture = new THREE.Texture(dispEl);
      dispTexture.minFilter = THREE.LinearFilter;
      dispTexture.magFilter = THREE.LinearFilter;
      dispTexture.wrapS = THREE.RepeatWrapping;
      dispTexture.wrapT = THREE.RepeatWrapping;
      dispTexture.needsUpdate = true;

      const scene = new THREE.Scene();
      const camera = new THREE.OrthographicCamera(
        width / -2,
        width / 2,
        height / 2,
        height / -2,
        1,
        1000,
      );
      camera.position.z = 1;

      const renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: "high-performance",
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setClearColor(0x000000, 1);
      renderer.setSize(width, height);
      container.appendChild(renderer.domElement);

      const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();
      textures.forEach((texture) => {
        texture.anisotropy = maxAnisotropy;
      });

      const startIndex = activeIndexRef.current;
      const material = new THREE.ShaderMaterial({
        uniforms: {
          effectFactor: { value: intensity },
          dispFactor: { value: 0 },
          isTransitioning: { value: 0 },
          texture1: { value: textures[startIndex] },
          texture2: { value: textures[startIndex] },
          disp: { value: dispTexture },
        },
        vertexShader: VERTEX_SHADER,
        fragmentShader: FRAGMENT_SHADER,
      });
      materialRef.current = material;

      const geometry = new THREE.PlaneGeometry(width, height, 1);
      const mesh = new THREE.Mesh(geometry, material);
      scene.add(mesh);
      sceneRef.current = { renderer, camera, mesh };

      const renderFrame = (now: number) => {
        if (disposed || !sceneRef.current || !materialRef.current) return;

        const { renderer: r, camera: c } = sceneRef.current;
        const material = materialRef.current;
        const transition = transitionRef.current;

        if (transition) {
          material.uniforms.isTransitioning.value = 1;

          if (now < transition.delayUntil) {
            material.uniforms.dispFactor.value = 0;
          } else {
            if (transition.animStart === 0) {
              transition.animStart = now;
            }

            const progress = Math.min(
              (now - transition.animStart) / durationMs,
              1,
            );
            material.uniforms.dispFactor.value = expoOut(progress);

            if (progress >= 1) {
              const { to } = transition;
              transitionRef.current = null;
              setSlideUniforms(to);
              onTransitionEndRef.current();
            }
          }
        }

        r.render(scene, c);
        animationRef.current = requestAnimationFrame(renderFrame);
      };

      animationRef.current = requestAnimationFrame(renderFrame);

      const handleResize = () => {
        if (!sceneRef.current || !materialRef.current || disposed) return;
        const nextWidth = container.clientWidth;
        const nextHeight = container.clientHeight;
        const { renderer: r, camera: cam, mesh: m } = sceneRef.current;
        cam.left = nextWidth / -2;
        cam.right = nextWidth / 2;
        cam.top = nextHeight / 2;
        cam.bottom = nextHeight / -2;
        cam.updateProjectionMatrix();
        r.setSize(nextWidth, nextHeight);
        m.geometry.dispose();
        m.geometry = new THREE.PlaneGeometry(nextWidth, nextHeight, 1);
      };

      window.addEventListener("resize", handleResize);

      return () => {
        window.removeEventListener("resize", handleResize);
        textures.forEach((texture) => texture.dispose());
        dispTexture.dispose();
        material.dispose();
        geometry.dispose();
        renderer.dispose();
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      };
    };

    const cleanupPromise = setup();

    return () => {
      disposed = true;
      cancelAnimationFrame(animationRef.current);
      cleanupPromise.then((cleanup) => cleanup?.());
      sceneRef.current = null;
      materialRef.current = null;
      texturesRef.current = [];
      transitionRef.current = null;
    };
  }, [images, intensity, durationMs]);

  useEffect(() => {
    if (targetIndex === null || targetIndex === activeIndex) return;

    const textures = texturesRef.current;
    const material = materialRef.current;
    if (!material || !textures[targetIndex] || !textures[activeIndex]) return;

    material.uniforms.texture1.value = textures[activeIndex];
    material.uniforms.texture2.value = textures[targetIndex];
    material.uniforms.isTransitioning.value = 1;
    material.uniforms.dispFactor.value = 0;

    transitionRef.current = {
      from: activeIndex,
      to: targetIndex,
      delayUntil: performance.now() + 200,
      animStart: 0,
    };
  }, [targetIndex, activeIndex]);

  return (
    <div ref={containerRef} className="absolute inset-0 z-0" aria-hidden />
  );
}
