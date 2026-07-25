import React from 'react';

interface SchoolLogoProps {
  className?: string;
  size?: number;
}

export default function SchoolLogo({ className = 'w-12 h-12', size }: SchoolLogoProps) {
  const style = size ? { width: `${size}px`, height: `${size}px` } : undefined;

  return (
    <svg
      viewBox="0 0 500 500"
      className={className}
      style={style}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {/* Outer Shield Path */}
        <clipPath id="shieldClip">
          <path d="M 250,20 C 370,20 460,70 460,190 C 460,330 360,430 250,470 C 140,430 40,330 40,190 C 40,70 130,20 250,20 Z" />
        </clipPath>
      </defs>

      {/* Flower Petals / Shield Outer Border (Yellow/Gold) */}
      <path
        d="M 250,10 C 275,10 295,25 315,15 C 335,5 360,15 375,30 C 390,45 405,45 420,60 C 435,75 445,95 455,115 C 465,135 475,155 475,180 C 475,205 470,230 465,255 C 460,280 450,305 435,330 C 420,355 400,380 375,405 C 350,430 320,450 285,465 C 265,475 235,475 215,465 C 180,450 150,430 125,405 C 100,380 80,355 65,330 C 50,305 40,280 35,255 C 30,230 25,205 25,180 C 25,155 35,135 45,115 C 55,95 65,75 80,60 C 95,45 110,45 125,30 C 140,15 165,5 185,15 C 205,25 225,10 250,10 Z"
        fill="#FFE600"
        stroke="#1E293B"
        strokeWidth="3"
      />

      {/* Inner Blue Shield */}
      <path
        d="M 250,25 C 360,25 445,72 445,188 C 445,320 350,415 250,452 C 150,415 55,320 55,188 C 55,72 140,25 250,25 Z"
        fill="#1E2B7B"
        stroke="#FFE600"
        strokeWidth="10"
      />

      {/* Inner Thin Gold Ring */}
      <path
        d="M 250,38 C 348,38 430,80 430,186 C 430,305 342,395 250,432 C 158,395 70,305 70,186 C 70,80 152,38 250,38 Z"
        fill="none"
        stroke="#FFE600"
        strokeWidth="2.5"
      />

      {/* Center Sun & Rays */}
      <g transform="translate(250, 240)">
        {/* Sun Rays */}
        {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle) => (
          <path
            key={angle}
            d="M 0,-38 L 8,-68 L 0,-85 L -8,-68 Z"
            fill="#FFE600"
            transform={`rotate(${angle})`}
          />
        ))}

        {/* Outer Sun Circle */}
        <circle r="42" fill="#FFE600" />
        <circle r="36" fill="#1E2B7B" />

        {/* Arabic Calligraphy Style Center Symbol */}
        <text
          x="0"
          y="12"
          textAnchor="middle"
          fill="#FFE600"
          fontSize="36"
          fontWeight="900"
          fontFamily="serif"
        >
          م
        </text>
      </g>

      {/* Left Stalk: Golden Rice (Padi) */}
      <g fill="#E2B808" stroke="#1E2B7B" strokeWidth="1">
        <path d="M 160,270 Q 150,210 200,160 Q 180,180 160,210 Q 145,240 160,270 Z" fill="#E2B808" />
        <circle cx="165" cy="180" r="10" />
        <circle cx="150" cy="205" r="11" />
        <circle cx="140" cy="235" r="11" />
        <circle cx="138" cy="265" r="11" />
        <circle cx="142" cy="295" r="11" />
        <circle cx="155" cy="325" r="10" />
        <circle cx="175" cy="350" r="9" />
      </g>

      {/* Right Stalk: White Cotton (Kapas) */}
      <g fill="#FFFFFF" stroke="#059669" strokeWidth="2">
        <path d="M 340,270 Q 350,210 300,160 Q 320,180 340,210 Q 355,240 340,270 Z" fill="#059669" />
        <circle cx="335" cy="180" r="11" />
        <circle cx="350" cy="205" r="12" />
        <circle cx="360" cy="235" r="12" />
        <circle cx="362" cy="265" r="12" />
        <circle cx="358" cy="295" r="12" />
        <circle cx="345" cy="325" r="11" />
        <circle cx="325" cy="350" r="10" />
      </g>

      {/* Top Arc Text: SMK MUHAMMADIYAH SAMPIT */}
      <path id="textArcTop" d="M 105,210 A 170,170 0 0,1 395,210" fill="none" />
      <text fill="#FFFFFF" fontSize="23" fontWeight="900" letterSpacing="2.5">
        <textPath href="#textArcTop" startOffset="50%" textAnchor="middle">
          SMK MUHAMMADIYAH SAMPIT
        </textPath>
      </text>

      {/* Bottom Text: SMKM */}
      <text
        x="250"
        y="420"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="34"
        fontWeight="900"
        letterSpacing="6"
        stroke="#1E293B"
        strokeWidth="1.5"
      >
        SMKM
      </text>

      {/* Two White Stars at bottom left & right */}
      <polygon points="120,380 125,395 140,395 128,405 132,420 120,410 108,420 112,405 100,395 115,395" fill="#FFFFFF" />
      <polygon points="380,380 385,395 400,395 388,405 392,420 380,410 368,420 372,405 360,395 375,395" fill="#FFFFFF" />
    </svg>
  );
}
