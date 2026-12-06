"use client";

import { useGLTF } from "@react-three/drei";

// Shared Draco decoder path for any GLB assets placed in public/models/
export const DRACO_DECODER_PATH =
  "https://www.gstatic.com/draco/versioned/decoders/1.5.7/";

export function preloadDracoModel(modelPath: string) {
  useGLTF.setDecoderPath(DRACO_DECODER_PATH);
  useGLTF.preload(modelPath, true);
}
