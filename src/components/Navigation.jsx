import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, BarChart3, Code2 } from 'lucide-react';

export default function Navigation() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 max-w-[390px] mx-auto bg-[#0D0E11]/92 backdrop-blur-md border-t border-[#262931] px-8 py-2.5 flex items-center justify-between">
      <NavLink
        to="/"
        className={({ isActive }) =>
          `flex flex-col items-center gap-1 text-[10px] font-mono tracking-wide transition-colors ${
            isActive ? 'text-[#E5A93C] font-semibold' : 'text-[#8C93A2] hover:text-[#F3F4F6]'
          }`
        }
      >
        <Home className="w-5 h-5 stroke-[1.75]" />
        <span>Home</span>
      </NavLink>

      <NavLink
        to="/dashboard"
        className={({ isActive }) =>
          `flex flex-col items-center gap-1 text-[10px] font-mono tracking-wide transition-colors ${
            isActive ? 'text-[#E5A93C] font-semibold' : 'text-[#8C93A2] hover:text-[#F3F4F6]'
          }`
        }
      >
        <BarChart3 className="w-5 h-5 stroke-[1.75]" />
        <span>Progress</span>
      </NavLink>

      <NavLink
        to="/day/12"
        className={({ isActive }) =>
          `flex flex-col items-center gap-1 text-[10px] font-mono tracking-wide transition-colors ${
            isActive ? 'text-[#E5A93C] font-semibold' : 'text-[#8C93A2] hover:text-[#F3F4F6]'
          }`
        }
      >
        <Code2 className="w-5 h-5 stroke-[1.75]" />
        <span>Today</span>
      </NavLink>
    </nav>
  );
}