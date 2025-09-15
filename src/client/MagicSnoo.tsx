// import React from 'react';

type ShapeState = { color: string; username: string };
type CanvasState = { [key: string]: ShapeState };
type MagicSnooProps = {
  colors: CanvasState;
  onShapeClick: (shapeId: string) => void;
};

export const MagicSnoo = ({ colors, onShapeClick }: MagicSnooProps) => {
  const getColor = (id: string) => {
    const defaultColor =
      {
        'sky-background': '#e1e1e1',
        'ground-surface': '#b0b0b0',
      }[id] || '#c7c7c7';
    return colors[id]?.color ?? (id.includes('snoo') ? '#f0f0f0' : defaultColor);
  };

  return (
    <svg
      width="400"
      height="400"
      viewBox="0 0 400 400"
      xmlns="http://www.w3.org/2000/svg"
      stroke="black"
      strokeWidth="2"
    >
      <rect
        id="sky-background"
        x="0"
        y="0"
        width="400"
        height="400"
        fill={getColor('sky-background')}
        strokeWidth="4"
        onClick={() => onShapeClick('sky-background')}
      />
      <polygon
        id="star-top-left"
        points="85,25 98,60 135,65 105,90 115,125 85,105 55,125 65,90 35,65 72,60"
        fill={getColor('star-top-left')}
        onClick={() => onShapeClick('star-top-left')}
      />
      <circle
        id="planet-top-right"
        cx="330"
        cy="80"
        r="40"
        fill={getColor('planet-top-right')}
        onClick={() => onShapeClick('planet-top-right')}
      />
      <path
        id="ground-surface"
        d="M 0 320 C 100 280, 300 280, 400 320 L 400 400 L 0 400 Z"
        fill={getColor('ground-surface')}
        onClick={() => onShapeClick('ground-surface')}
      />
      <ellipse
        id="snoo-foot-left"
        cx="180"
        cy="325"
        rx="25"
        ry="12"
        fill={getColor('snoo-foot-left')}
        onClick={() => onShapeClick('snoo-foot-left')}
      />
      <ellipse
        id="snoo-foot-right"
        cx="245"
        cy="325"
        rx="25"
        ry="12"
        fill={getColor('snoo-foot-right')}
        onClick={() => onShapeClick('snoo-foot-right')}
      />
      <ellipse
        id="snoo-body"
        cx="210"
        cy="250"
        rx="55"
        ry="80"
        fill={getColor('snoo-body')}
        onClick={() => onShapeClick('snoo-body')}
      />
      <rect
        id="wand-stick"
        x="110"
        y="180"
        width="18"
        height="130"
        fill={getColor('wand-stick')}
        transform="rotate(-25 119 245)"
        onClick={() => onShapeClick('wand-stick')}
      />
      <polygon
        id="wand-star"
        points="115,155 121,170 137,172 125,184 129,200 115,190 101,200 105,184 93,172 109,170"
        fill={getColor('wand-star')}
        onClick={() => onShapeClick('wand-star')}
      />
      <ellipse
        id="snoo-head"
        cx="210"
        cy="160"
        rx="65"
        ry="60"
        fill={getColor('snoo-head')}
        onClick={() => onShapeClick('snoo-head')}
      />
      <ellipse
        id="snoo-ear-left"
        cx="155"
        cy="120"
        rx="20"
        ry="35"
        fill={getColor('snoo-ear-left')}
        transform="rotate(-20 155 120)"
        onClick={() => onShapeClick('snoo-ear-left')}
      />
      <ellipse
        id="snoo-ear-right"
        cx="265"
        cy="120"
        rx="20"
        ry="35"
        fill={getColor('snoo-ear-right')}
        transform="rotate(20 265 120)"
        onClick={() => onShapeClick('snoo-ear-right')}
      />
      <line
        id="snoo-antenna-stick"
        x1="240"
        y1="105"
        x2="265"
        y2="70"
        strokeWidth="3"
        onClick={() => onShapeClick('snoo-antenna-stick')}
      />
      <circle
        id="snoo-antenna-ball"
        cx="270"
        cy="65"
        r="10"
        fill={getColor('snoo-antenna-ball')}
        onClick={() => onShapeClick('snoo-antenna-ball')}
      />
      <circle
        id="snoo-eye-left"
        cx="190"
        cy="160"
        r="9"
        fill={getColor('snoo-eye-left')}
        onClick={() => onShapeClick('snoo-eye-left')}
      />
      <circle
        id="snoo-eye-right"
        cx="230"
        cy="160"
        r="9"
        fill={getColor('snoo-eye-right')}
        onClick={() => onShapeClick('snoo-eye-right')}
      />
    </svg>
  );
};
