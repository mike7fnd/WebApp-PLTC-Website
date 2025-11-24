import React from 'react'

// Replaced with Airbnb-style (bnb) inspired SVG icons.
// These are lightweight inline SVGs optimized for color-inheritance and easy scaling.
export default function Icon({ name, className = 'w-6 h-6', stroke = 'currentColor' }) {
  const common = { width: '1em', height: '1em', viewBox: '0 0 24 24', fill: 'none', xmlns: 'http://www.w3.org/2000/svg' }
  switch (name) {
    case 'home':
      return (
        <svg {...common} className={className}>
          <g stroke={stroke} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 11.5L12 5l9 6.5" />
            <path d="M5 21V12h14v9" />
          </g>
        </svg>
      )
    case 'search':
      return (
        <svg {...common} className={className}>
          <g stroke={stroke} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="5.2" />
            <path d="M21 21l-4.5-4.5" />
          </g>
        </svg>
      )
    case 'user':
      return (
        <svg {...common} className={className}>
          <g stroke={stroke} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="8" r="3" />
            <path d="M5.5 20a6.5 6.5 0 0 1 13 0" />
          </g>
        </svg>
      )
    case 'bell':
      return (
        <svg {...common} className={className}>
          <g stroke={stroke} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 8a6 6 0 1 0-12 0v4l-1.5 1.5" />
            <path d="M13.7 20a2 2 0 0 1-3.4 0" />
          </g>
        </svg>
      )
    case 'message':
      return (
        <svg {...common} className={className}>
          <g stroke={stroke} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </g>
        </svg>
      )
    case 'star':
      return (
        <svg {...common} className={className}>
          <g stroke={stroke} strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" fill="none">
            <path d="M12 17.3L7.2 20l1-5.3L4 11.1l5.4-.8L12 5l2.6 5.3 5.4.8-4.2 3.6L16.8 20z" />
          </g>
        </svg>
      )
    default:
      return (
        <svg {...common} className={className}>
          <rect width="24" height="24" fill="none" />
        </svg>
      )
  }
}
