import React from 'react';

export const OwlIcon: React.FC<{ className?: string }> = ({ className = 'w-8 h-8' }) => (
  <svg
    viewBox="0 0 64 64"
    className={className}
    role="img"
    aria-label="Ikon Burung Hantu Biru Laut"
  >
    <circle cx="32" cy="32" r="30" fill="#0369A1" />
    <circle cx="32" cy="32" r="27" fill="none" stroke="#38BDF8" strokeWidth="1.5" opacity="0.55" />
    {/* Owl ear tufts & body */}
    <path
      d="M15 17 L23 23 C26 21 38 21 41 23 L49 17 L46 33 C47 45 40 53 32 53 C24 53 17 45 18 33 Z"
      fill="#0C4A6E"
      stroke="#BAE6FD"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    {/* Chest plumage */}
    <ellipse cx="32" cy="43" rx="9" ry="8" fill="#E0F2FE" />
    <path d="M28 41 Q32 44 36 41 M29 45 Q32 48 35 45" fill="none" stroke="#0284C7" strokeWidth="1.4" strokeLinecap="round" />
    {/* Facial disc */}
    <circle cx="25" cy="30" r="7.5" fill="#F0F9FF" stroke="#0284C7" strokeWidth="1.5" />
    <circle cx="39" cy="30" r="7.5" fill="#F0F9FF" stroke="#0284C7" strokeWidth="1.5" />
    {/* Golden eyes */}
    <circle cx="25" cy="30" r="4.2" fill="#F59E0B" />
    <circle cx="39" cy="30" r="4.2" fill="#F59E0B" />
    <circle cx="25" cy="30" r="2.2" fill="#082F49" />
    <circle cx="39" cy="30" r="2.2" fill="#082F49" />
    <circle cx="26.2" cy="28.8" r="1" fill="#FFFFFF" />
    <circle cx="40.2" cy="28.8" r="1" fill="#FFFFFF" />
    {/* Beak */}
    <polygon points="32,33 28.5,38.5 35.5,38.5" fill="#F59E0B" stroke="#B45309" strokeWidth="1" strokeLinejoin="round" />
  </svg>
);
