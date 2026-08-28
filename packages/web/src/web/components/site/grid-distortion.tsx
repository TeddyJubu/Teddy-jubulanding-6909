import { useEffect, useRef } from "react";
import * as THREE from "three";
import "./grid-distortion.css";

type GridDistortionProps = {
  grid?: number;
  mouse?: number;
  strength?: number;
  relaxation?: number;
  imageSrc: string;
  className?: string;
};

const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = `
  varying vec2 vUv;
  uniform sampler2D uDataTexture;
  uniform sampler2D uTexture;
  uniform vec4 resolution;
  uniform float uStrength;

  void main() {
    vec2 uv = vUv;
    vec4 offset = texture2D(uDataTexture, vUv);
    float aspect1 = resolution.x / resolution.y;
    float aspect2 = resolution.z / resolution.w;

    if (aspect1 < aspect2) {
      uv.y = uv.y * aspect1 / aspect2 + (1.0 - aspect1 / aspect2) * 0.5;
    } else {
      uv.x = uv.x * aspect2 / aspect1 + (1.0 - aspect2 / aspect1) * 0.5;
    }

    uv += offset.rg * uStrength;
    gl_FragColor = texture2D(uTexture, uv);
  }
`;

export function GridDistortion({
  grid = 15,
  mouse = 0.1,
  strength = 0.15,
  relaxation = 0.9,
  imageSrc,
  className = "",
}: GridDistortionProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let geometry: THREE.PlaneGeometry | null = null;
    let material: THREE.ShaderMaterial | null = null;
    let texture: THREE.Texture | null = null;
    let animationFrame = 0;
    let resizeObserver: ResizeObserver | null = null;
    let disposed = false;

    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setClearColor(0x000000, 0);
      renderer.domElement.setAttribute("aria-hidden", "true");
      container.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 10);
      camera.position.z = 1;

      geometry = new THREE.PlaneGeometry(2, 2);
      const data = new Float32Array(grid * grid * 3);
      const dataTexture = new THREE.DataTexture(
        data,
        grid,
        grid,
        THREE.RGBFormat,
        THREE.FloatType,
      );
      dataTexture.needsUpdate = true;

      material = new THREE.ShaderMaterial({
        vertexShader,
        fragmentShader,
        uniforms: {
          uDataTexture: { value: dataTexture },
          uTexture: { value: dataTexture },
          resolution: { value: new THREE.Vector4() },
          uStrength: { value: strength },
        },
        transparent: true,
      });

      const mesh = new THREE.Mesh(geometry, material);
      scene.add(mesh);

      const targetMouse = new THREE.Vector2();
      const currentMouse = new THREE.Vector2();
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      const renderFrame = () => {
        currentMouse.x += (targetMouse.x - currentMouse.x) * relaxation;
        currentMouse.y += (targetMouse.y - currentMouse.y) * relaxation;

        const dataArray = dataTexture.image.data as Float32Array;
        for (let i = 0; i < dataArray.length; i += 3) {
          dataArray[i] += currentMouse.x * mouse;
          dataArray[i + 1] += currentMouse.y * mouse;
          dataArray[i] *= 0.92;
          dataArray[i + 1] *= 0.92;
        }
        dataTexture.needsUpdate = true;
        renderer?.render(scene, camera);
      };

      const animate = () => {
        if (disposed) return;
        renderFrame();
        if (!reduceMotion) animationFrame = requestAnimationFrame(animate);
      };

      const handlePointerMove = (event: PointerEvent) => {
        const rect = container.getBoundingClientRect();
        const inside =
          event.clientX >= rect.left &&
          event.clientX <= rect.right &&
          event.clientY >= rect.top &&
          event.clientY <= rect.bottom;

        if (!inside || rect.width === 0 || rect.height === 0) {
          targetMouse.set(0, 0);
          return;
        }

        targetMouse.set(
          (event.clientX - rect.left) / rect.width - 0.5,
          (event.clientY - rect.top) / rect.height - 0.5,
        );
      };

      const resize = () => {
        if (!renderer) return;
        const width = container.clientWidth;
        const height = container.clientHeight;
        if (width === 0 || height === 0) return;

        renderer.setSize(width, height, false);
        material?.uniforms.resolution.value.set(
          width,
          height,
          width / height,
          1,
        );
      };

      window.addEventListener("pointermove", handlePointerMove, { passive: true });
      window.addEventListener("resize", resize);
      resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(container);
      resize();
      animate();

      const textureLoader = new THREE.TextureLoader();
      textureLoader.load(imageSrc, (loadedTexture) => {
        if (disposed || !material) {
          loadedTexture.dispose();
          return;
        }
        texture = loadedTexture;
        texture.colorSpace = THREE.SRGBColorSpace;
        material.uniforms.uTexture.value = texture;
        material.uniforms.uTexture.value.needsUpdate = true;
        if (reduceMotion) renderFrame();
      });

      return () => {
        disposed = true;
        cancelAnimationFrame(animationFrame);
        window.removeEventListener("pointermove", handlePointerMove);
        window.removeEventListener("resize", resize);
        resizeObserver?.disconnect();
        texture?.dispose();
        dataTexture.dispose();
        geometry?.dispose();
        material?.dispose();
        renderer?.dispose();
        renderer?.domElement.remove();
      };
    } catch {
      renderer?.dispose();
      geometry?.dispose();
      material?.dispose();
      texture?.dispose();
      renderer?.domElement.remove();
      return;
    }
  }, [grid, imageSrc, mouse, relaxation, strength]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`distortion-container ${className}`.trim()}
    />
  );
}
