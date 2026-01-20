"use client";
import { useRef } from "react";
// import { Image } from "@react-three/drei";

export const WebGLImage = ({ src, ...props }: any) => {
    // Implementation would use R3F Image or Plane with custom shader
    return <img src={src} className="w-full h-auto opacity-100" alt="WebGL" />;
}
