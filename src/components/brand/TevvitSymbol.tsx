"use client";

import React, { useId } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface TevvitSymbolProps {
  variant?: "white" | "indigo";
  className?: string;
  animateAssembly?: boolean;
  size?: number;
}

/**
 * Renders the authoritative Tevvit brand symbol without altering its geometry.
 * - "white" uses the exact vector paths from public/images/tevvit-symbol-white.svg
 *   with optional 60-degree isometric layer assembly animation.
 * - "indigo" renders the official extracted high-resolution indigo symbol asset.
 */
export function TevvitSymbol({
  variant = "white",
  className = "",
  animateAssembly = false,
  size = 40,
}: TevvitSymbolProps) {
  const uid = useId().replace(/:/g, "");
  const prefersReducedMotion = useReducedMotion();
  const shouldAnimate = animateAssembly && !prefersReducedMotion;

  const width = Math.round(size * 1.25);
  const height = size;

  if (variant === "indigo") {
    return (
      <img
        src="/brand/tevvit-symbol-indigo.png"
        alt="Tevvit Official Brand Symbol"
        width={width}
        height={height}
        className={`inline-block select-none object-contain ${className}`}
        style={{ width, height }}
      />
    );
  }

  const ids = {
    wing: `${uid}_wing`,
    topRight: `${uid}_topRight`,
    topRightShadow: `${uid}_topRightShadow`,
    twistMain: `${uid}_twistMain`,
    twistCrease: `${uid}_twistCrease`,
    vLeft: `${uid}_vLeft`,
    vRight: `${uid}_vRight`,
    apexCrease: `${uid}_apexCrease`,
    softDepth: `${uid}_softDepth`,
  };

  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 240 192"
      width={width}
      height={height}
      fill="none"
      className={`inline-block select-none overflow-visible ${className}`}
      role="img"
      aria-label="Tevvit Official Brand Symbol"
    >
      <defs>
        <linearGradient id={ids.wing} x1="20" y1="6" x2="72" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="76%" stopColor="#E9EEFC" />
          <stop offset="100%" stopColor="#E9EEFC" />
        </linearGradient>

        <linearGradient id={ids.topRight} x1="112" y1="34" x2="224" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#5B64EC" />
          <stop offset="22%" stopColor="#858EF9" />
          <stop offset="56%" stopColor="#DFE5FB" />
          <stop offset="100%" stopColor="#FFFFFF" />
        </linearGradient>

        <linearGradient id={ids.topRightShadow} x1="106" y1="62" x2="156" y2="12" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#5B64EC" stopOpacity="0.74" />
          <stop offset="65%" stopColor="#858EF9" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>

        <linearGradient id={ids.twistMain} x1="150" y1="6" x2="86" y2="104" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="48%" stopColor="#DCE3FA" />
          <stop offset="84%" stopColor="#8992FA" />
          <stop offset="100%" stopColor="#646DF0" />
        </linearGradient>

        <linearGradient id={ids.twistCrease} x1="76" y1="52" x2="108" y2="98" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8992FA" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#646DF0" stopOpacity="0.96" />
        </linearGradient>

        <linearGradient id={ids.vLeft} x1="60" y1="74" x2="106" y2="176" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="54%" stopColor="#E9EEFC" />
          <stop offset="88%" stopColor="#9DA6FC" />
          <stop offset="100%" stopColor="#7E87F7" />
        </linearGradient>

        <linearGradient id={ids.vRight} x1="92" y1="184" x2="180" y2="72" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E3E8FA" />
          <stop offset="45%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#FFFFFF" />
        </linearGradient>

        <linearGradient id={ids.apexCrease} x1="80" y1="158" x2="114" y2="184" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#7E87F7" stopOpacity="0.96" />
          <stop offset="100%" stopColor="#E3E8FA" stopOpacity="0" />
        </linearGradient>

        <filter id={ids.softDepth} x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="3" stdDeviation="2.8" floodColor="#101828" floodOpacity="0.16" />
        </filter>
      </defs>

      <g filter={`url(#${ids.softDepth})`}>
        {/* GROUP 1: Detached Upper-Left Wing */}
        <motion.g
          data-layer="wing-left"
          initial={shouldAnimate ? { opacity: 0, x: -16, y: -10 } : false}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 0.55, delay: 0.05, ease }}
        >
          <path
            d="M 35.5 6.0 L 83.5 6.0 C 90.2 6.0 94.4 13.2 91.0 19.0 L 72.8 50.6 C 71.1 53.6 67.9 55.4 64.4 55.4 L 14.0 55.4 C 8.2 55.4 4.6 49.1 7.5 44.0 L 26.2 11.6 C 28.0 8.2 31.6 6.0 35.5 6.0 Z"
            fill={`url(#${ids.wing})`}
          />
          <path
            d="M 36.0 7.2 L 83.0 7.2 C 88.6 7.2 91.8 12.6 89.8 17.8"
            stroke="rgba(255, 255, 255, 0.92)"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        </motion.g>

        {/* GROUP 2: Curved Upper-Right Sweeping Ribbon */}
        <motion.g
          data-layer="ribbon-top-right"
          initial={shouldAnimate ? { opacity: 0, x: 18, y: -12 } : false}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 0.6, delay: 0.14, ease }}
        >
          <path
            d="M 161.0 6.0 L 225.8 6.0 C 231.8 6.0 235.6 12.5 232.6 17.7 L 213.6 50.6 C 211.8 53.7 208.5 55.6 204.9 55.6 L 149.2 55.6 C 133.2 55.6 119.2 63.5 110.4 77.0 L 97.0 98.8 L 83.0 74.2 C 97.6 36.2 125.4 6.0 161.0 6.0 Z"
            fill={`url(#${ids.topRight})`}
          />
          <path
            d="M 161.0 6.0 C 140.2 6.0 124.6 22.6 114.2 44.4 L 97.0 98.8 L 110.4 77.0 C 119.2 63.5 133.2 55.6 149.2 55.6 L 165.8 55.6 C 148.2 46.8 146.6 15.2 161.0 6.0 Z"
            fill={`url(#${ids.topRightShadow})`}
          />
          <path
            d="M 161.5 7.2 L 225.2 7.2 C 230.2 7.2 233.2 12.2 231.2 16.5"
            stroke="rgba(255, 255, 255, 0.92)"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        </motion.g>

        {/* GROUP 3: Central Twisting Ribbon Core */}
        <motion.g
          data-layer="ribbon-twist-core"
          initial={shouldAnimate ? { opacity: 0, scale: 0.92 } : false}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.2, ease }}
          style={{ transformOrigin: "110px 60px" }}
        >
          <path
            d="M 77.4 48.6 C 74.5 57.2 78.0 67.6 84.0 77.8 L 97.2 100.6 L 106.5 84.4 L 85.8 50.0 C 83.0 45.4 78.8 44.2 77.4 48.6 Z"
            fill={`url(#${ids.twistCrease})`}
          />
          <path
            d="M 161.0 6.0 C 123.0 6.0 95.5 23.0 78.8 49.4 C 75.2 55.0 77.4 63.6 83.0 73.4 L 100.4 103.2 L 126.0 58.6 C 136.8 40.0 144.8 6.0 161.0 6.0 Z"
            fill={`url(#${ids.twistMain})`}
          />
          <path
            d="M 158.4 7.2 C 124.6 7.6 97.6 23.6 80.4 50.0"
            stroke="rgba(255, 255, 255, 0.92)"
            strokeWidth="1.35"
            strokeLinecap="round"
          />
        </motion.g>

        {/* GROUP 4: Continuous Lower V-Shaped Ribbon */}
        <motion.g
          data-layer="ribbon-v-base"
          initial={shouldAnimate ? { opacity: 0, y: 16 } : false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.28, ease }}
        >
          <path
            d="M 77.8 50.0 L 57.0 86.2 C 53.0 93.2 53.0 101.8 57.0 108.8 L 88.4 163.2 C 93.0 171.0 101.4 175.8 110.4 175.8 L 124.8 175.8 C 114.4 175.8 105.6 170.4 100.8 161.6 L 115.2 136.6 L 82.8 80.4 C 77.0 70.4 74.6 58.2 77.8 50.0 Z"
            fill={`url(#${ids.vLeft})`}
          />
          <path
            d="M 84.0 155.4 L 88.4 163.2 C 93.0 171.0 101.4 175.8 110.4 175.8 L 125.4 175.8 C 114.2 175.8 106.4 169.0 102.0 159.8 L 106.2 152.2 C 100.2 160.8 90.2 161.8 84.0 155.4 Z"
            fill={`url(#${ids.apexCrease})`}
          />
          <path
            d="M 101.0 161.2 L 149.2 77.6 C 151.8 73.2 156.6 70.4 161.8 70.4 L 199.6 70.4 L 145.2 164.6 C 141.0 171.8 133.2 175.8 124.8 175.8 L 110.4 175.8 C 103.4 175.8 98.2 168.0 101.0 161.2 Z"
            fill={`url(#${ids.vRight})`}
          />
          <path
            d="M 76.4 54.0 L 58.2 85.8 C 54.4 92.6 54.4 101.0 58.2 107.8 L 88.4 160.2"
            stroke="rgba(255, 255, 255, 0.92)"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
          <path
            d="M 102.2 160.6 L 150.0 78.0 C 152.4 74.0 156.8 71.6 161.6 71.6 L 197.4 71.6"
            stroke="rgba(255, 255, 255, 0.92)"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        </motion.g>
      </g>
    </svg>
  );
}
