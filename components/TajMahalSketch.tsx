"use client";

import React from "react";

interface TajMahalSketchProps {
  className?: string;
  color?: string;
  opacity?: number;
}

/**
 * A detailed line-art / sketch SVG of the Taj Mahal silhouette.
 * Designed to be used as a decorative background element.
 */
export const TajMahalSketch: React.FC<TajMahalSketchProps> = ({
  className = "",
  color = "currentColor",
  opacity = 0.06,
}) => {
  return (
    <svg
      viewBox="0 0 800 500"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ opacity }}
      aria-hidden="true"
    >
      {/* Main Dome */}
      <path
        d="M400 60 C400 60 340 120 340 180 C340 210 360 230 400 230 C440 230 460 210 460 180 C460 120 400 60 400 60Z"
        stroke={color}
        strokeWidth="1.5"
        fill="none"
      />
      {/* Dome Inner Detail */}
      <path
        d="M400 80 C400 80 355 130 355 178 C355 200 372 215 400 215 C428 215 445 200 445 178 C445 130 400 80 400 80Z"
        stroke={color}
        strokeWidth="0.8"
        fill="none"
      />
      {/* Finial / Spire on top */}
      <line x1="400" y1="60" x2="400" y2="30" stroke={color} strokeWidth="1.5" />
      <circle cx="400" cy="26" r="5" stroke={color} strokeWidth="1" fill="none" />
      <path d="M397 22 L400 15 L403 22" stroke={color} strokeWidth="1" fill="none" />

      {/* Main Body / Facade */}
      <rect x="340" y="230" width="120" height="120" stroke={color} strokeWidth="1.5" fill="none" rx="2" />
      
      {/* Central Arch (main entrance) */}
      <path
        d="M370 350 L370 280 C370 260 400 245 400 245 C400 245 430 260 430 280 L430 350"
        stroke={color}
        strokeWidth="1.5"
        fill="none"
      />
      {/* Inner arch detail */}
      <path
        d="M378 350 L378 288 C378 272 400 260 400 260 C400 260 422 272 422 288 L422 350"
        stroke={color}
        strokeWidth="0.8"
        fill="none"
      />

      {/* Base platform */}
      <rect x="280" y="350" width="240" height="16" stroke={color} strokeWidth="1.5" fill="none" />
      {/* Lower platform */}
      <rect x="260" y="366" width="280" height="10" stroke={color} strokeWidth="1" fill="none" />
      {/* Ground platform */}
      <rect x="240" y="376" width="320" height="8" stroke={color} strokeWidth="0.8" fill="none" />

      {/* Left Minaret */}
      <rect x="260" y="180" width="22" height="170" stroke={color} strokeWidth="1.2" fill="none" />
      {/* Left minaret dome */}
      <path
        d="M271 180 C271 180 260 165 260 155 C260 148 265 143 271 143 C277 143 282 148 282 155 C282 165 271 180 271 180Z"
        stroke={color}
        strokeWidth="1"
        fill="none"
      />
      <line x1="271" y1="143" x2="271" y2="130" stroke={color} strokeWidth="1" />
      <circle cx="271" cy="127" r="3" stroke={color} strokeWidth="0.8" fill="none" />
      {/* Left minaret bands */}
      <line x1="260" y1="220" x2="282" y2="220" stroke={color} strokeWidth="0.6" />
      <line x1="260" y1="260" x2="282" y2="260" stroke={color} strokeWidth="0.6" />
      <line x1="260" y1="300" x2="282" y2="300" stroke={color} strokeWidth="0.6" />

      {/* Right Minaret */}
      <rect x="518" y="180" width="22" height="170" stroke={color} strokeWidth="1.2" fill="none" />
      {/* Right minaret dome */}
      <path
        d="M529 180 C529 180 518 165 518 155 C518 148 523 143 529 143 C535 143 540 148 540 155 C540 165 529 180 529 180Z"
        stroke={color}
        strokeWidth="1"
        fill="none"
      />
      <line x1="529" y1="143" x2="529" y2="130" stroke={color} strokeWidth="1" />
      <circle cx="529" cy="127" r="3" stroke={color} strokeWidth="0.8" fill="none" />
      {/* Right minaret bands */}
      <line x1="518" y1="220" x2="540" y2="220" stroke={color} strokeWidth="0.6" />
      <line x1="518" y1="260" x2="540" y2="260" stroke={color} strokeWidth="0.6" />
      <line x1="518" y1="300" x2="540" y2="300" stroke={color} strokeWidth="0.6" />

      {/* Side domes — Left */}
      <path
        d="M320 230 C320 230 305 215 305 205 C305 195 312 190 320 190 C328 190 335 195 335 205 C335 215 320 230 320 230Z"
        stroke={color}
        strokeWidth="1"
        fill="none"
      />
      <line x1="320" y1="190" x2="320" y2="180" stroke={color} strokeWidth="0.8" />
      <circle cx="320" cy="177" r="2.5" stroke={color} strokeWidth="0.6" fill="none" />

      {/* Side domes — Right */}
      <path
        d="M480 230 C480 230 465 215 465 205 C465 195 472 190 480 190 C488 190 495 195 495 205 C495 215 480 230 480 230Z"
        stroke={color}
        strokeWidth="1"
        fill="none"
      />
      <line x1="480" y1="190" x2="480" y2="180" stroke={color} strokeWidth="0.8" />
      <circle cx="480" cy="177" r="2.5" stroke={color} strokeWidth="0.6" fill="none" />

      {/* Decorative facade windows — left */}
      <path
        d="M350 270 C350 270 348 265 345 265 C342 265 340 270 340 270"
        stroke={color}
        strokeWidth="0.6"
        fill="none"
      />
      <path
        d="M350 295 C350 295 348 290 345 290 C342 290 340 295 340 295"
        stroke={color}
        strokeWidth="0.6"
        fill="none"
      />

      {/* Decorative facade windows — right */}
      <path
        d="M460 270 C460 270 458 265 455 265 C452 265 450 270 450 270"
        stroke={color}
        strokeWidth="0.6"
        fill="none"
      />
      <path
        d="M460 295 C460 295 458 290 455 290 C452 290 450 295 450 295"
        stroke={color}
        strokeWidth="0.6"
        fill="none"
      />

      {/* Reflecting pool / water channel lines */}
      <line x1="380" y1="400" x2="420" y2="400" stroke={color} strokeWidth="0.5" />
      <line x1="385" y1="410" x2="415" y2="410" stroke={color} strokeWidth="0.4" />
      <line x1="390" y1="420" x2="410" y2="420" stroke={color} strokeWidth="0.3" />

      {/* Garden cypress trees — left side */}
      <path d="M200 384 L200 340 L195 384 M200 340 L205 384" stroke={color} strokeWidth="0.6" fill="none" />
      <path d="M220 384 L220 345 L215 384 M220 345 L225 384" stroke={color} strokeWidth="0.6" fill="none" />
      
      {/* Garden cypress trees — right side */}
      <path d="M580 384 L580 345 L575 384 M580 345 L585 384" stroke={color} strokeWidth="0.6" fill="none" />
      <path d="M600 384 L600 340 L595 384 M600 340 L605 384" stroke={color} strokeWidth="0.6" fill="none" />

      {/* Far outer minarets (smaller) — left */}
      <rect x="175" y="240" width="14" height="110" stroke={color} strokeWidth="0.8" fill="none" />
      <path
        d="M182 240 C182 240 175 230 175 224 C175 219 178 216 182 216 C186 216 189 219 189 224 C189 230 182 240 182 240Z"
        stroke={color}
        strokeWidth="0.7"
        fill="none"
      />
      <line x1="182" y1="216" x2="182" y2="207" stroke={color} strokeWidth="0.7" />
      <circle cx="182" cy="205" r="2" stroke={color} strokeWidth="0.5" fill="none" />

      {/* Far outer minarets (smaller) — right */}
      <rect x="611" y="240" width="14" height="110" stroke={color} strokeWidth="0.8" fill="none" />
      <path
        d="M618 240 C618 240 611 230 611 224 C611 219 614 216 618 216 C622 216 625 219 625 224 C625 230 618 240 618 240Z"
        stroke={color}
        strokeWidth="0.7"
        fill="none"
      />
      <line x1="618" y1="216" x2="618" y2="207" stroke={color} strokeWidth="0.7" />
      <circle cx="618" cy="205" r="2" stroke={color} strokeWidth="0.5" fill="none" />
    </svg>
  );
};
