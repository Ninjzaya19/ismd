import React from 'react';
import Svg, { Path, Rect, Circle, Line } from 'react-native-svg';

// A small shared icon set matching the original design canvas mockup's
// inline-SVG icons (stroke-based, 24x24 viewBox, no fill unless noted).
export default function Icon({ name, size = 22, color = '#78716C', filled = false }) {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: color,
    strokeWidth: 1.8,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  };

  switch (name) {
    case 'home':
      return (
        <Svg {...common}>
          <Path d="M3 11 12 3l9 8" />
          <Path d="M5 10v10h14V10" />
        </Svg>
      );
    case 'calendar':
      return (
        <Svg {...common}>
          <Rect x="3" y="4" width="18" height="17" rx="2" />
          <Path d="M3 9h18M8 2v4M16 2v4" />
        </Svg>
      );
    case 'chat':
      return (
        <Svg {...common}>
          <Path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" />
        </Svg>
      );
    case 'bookmark':
      return (
        <Svg {...common} fill={filled ? color : 'none'}>
          <Path d="M6 3h12v18l-6-4-6 4z" />
        </Svg>
      );
    case 'person':
      return (
        <Svg {...common}>
          <Circle cx="12" cy="8" r="4" />
          <Path d="M4 21a8 8 0 0 1 16 0" />
        </Svg>
      );
    case 'bell':
      return (
        <Svg {...common} fill={filled ? color : 'none'}>
          <Path d="M12 2a6 6 0 0 0-6 6v3.5c0 .7-.3 1.4-.8 1.9L4 15h16l-1.2-1.6c-.5-.5-.8-1.2-.8-1.9V8a6 6 0 0 0-6-6z" />
          <Path d="M9.5 19a2.5 2.5 0 0 0 5 0" />
        </Svg>
      );
    case 'image':
      return (
        <Svg {...common}>
          <Rect x="3" y="3" width="18" height="18" rx="3" />
          <Circle cx="8.5" cy="9" r="1.5" />
          <Path d="m21 15-5-5L5 21" />
        </Svg>
      );
    case 'send':
      return (
        <Svg {...common} fill={color} stroke="none">
          <Path d="M3 11l18-8-8 18-2-8-8-2z" />
        </Svg>
      );
    default:
      return null;
  }
}
