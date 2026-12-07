import { useFrame } from "@react-three/fiber";
import { Bloom, EffectComposer, Outline } from "@react-three/postprocessing";
import type { ComponentRef } from "react";
import { useRef } from "react";
import { MathUtils } from "three";
import { useSetupStore } from "../shared/setup.store";

export function SceneEffects() {
  const bloom = useRef<ComponentRef<typeof Bloom>>(null);
  const glow = useSetupStore((state) => {
    return state.glowIntensity;
  });

  useFrame((_, delta) => {
    if (!bloom.current) {
      return;
    }
    bloom.current.intensity = MathUtils.damp(
      bloom.current.intensity,
      glow * 0.45,
      3,
      delta,
    );
  });

  return (
    <EffectComposer autoClear={false} multisampling={0}>
      <Outline
        blur
        edgeStrength={4}
        hiddenEdgeColor={0xc8b6ef}
        visibleEdgeColor={0xc8b6ef}
      />
      <Bloom
        intensity={glow * 0.45}
        luminanceSmoothing={0.75}
        luminanceThreshold={0.55}
        mipmapBlur
        ref={bloom}
      />
    </EffectComposer>
  );
}
