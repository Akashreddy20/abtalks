import React from 'react';
import { Link } from 'react-router-dom';

export default function Header({ isLanding = true }) {
  return (
    <header className="sticky top-0 z-40 bg-[#0D0E11]/92 backdrop-blur-md border-b border-[#262931]/60 px-5 h-14 flex items-center justify-between">
      <Link to="/" className="flex items-center gap-2">
        <span className="font-serif text-lg font-bold tracking-tight text-[#F3F4F6]">
          AB<span className="text-[#E5A93C]">Talks</span>
        </span>
      </Link>

      {/* Neutral program badge replacing progress count */}
      <div className="px-2.5 py-1 rounded bg-[#16181D] border border-[#262931] text-[10px] font-mono tracking-wider text-[#8C93A2] font-medium">
        60 DAYS
      </div>
    </header>
  );
}