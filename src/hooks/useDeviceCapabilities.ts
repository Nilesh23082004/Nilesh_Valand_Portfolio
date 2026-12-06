"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export interface DeviceCapabilities {
  mounted: boolean;
  isMobile: boolean;
  isLowEnd: boolean;
  webglSupported: boolean;
  prefersReducedMotion: boolean;
  shouldUse2DFallback: boolean;
}

interface NavigatorWithExtras extends Navigator {
  deviceMemory?: number;
  connection?: {
    saveData?: boolean;
  };
}

function checkWebGLSupport(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

export function useDeviceCapabilities(): DeviceCapabilities {
  const prefersReducedMotion = useReducedMotion();
  const [state, setState] = useState({
    mounted: false,
    isMobile: false,
    isLowEnd: false,
    webglSupported: true,
  });

  useEffect(() => {
    const update = () => {
      const nav = navigator as NavigatorWithExtras;
      const isMobile = window.innerWidth < 768;
      const lowCores =
        typeof nav.hardwareConcurrency === "number" &&
        nav.hardwareConcurrency <= 2;
      const lowMemory =
        typeof nav.deviceMemory === "number" && nav.deviceMemory <= 2;
      const saveData = Boolean(nav.connection?.saveData);
      const webglSupported = checkWebGLSupport();

      setState({
        mounted: true,
        isMobile,
        isLowEnd: lowCores || lowMemory || saveData,
        webglSupported,
      });
    };

    update();
    window.addEventListener("resize", update, { passive: true });
    return () => window.removeEventListener("resize", update);
  }, []);

  const shouldUse2DFallback =
    !state.webglSupported || state.isLowEnd || prefersReducedMotion;

  return {
    ...state,
    prefersReducedMotion,
    shouldUse2DFallback,
  };
}
