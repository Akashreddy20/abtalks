import React from 'react';
import { ArrowDown } from 'lucide-react';

export default function JourneyMemoryCard({ memory }) {
  if (!memory) return null;

  return (
    <div className="space-y-3 font-sans">
      <div className="flex items-center justify-between">
        <h3 className="text-[11px] font-mono font-medium uppercase tracking-widest text-[#8C93A2]">
          Your Journey Remembers
        </h3>
        <span className="w-1.5 h-1.5 rounded-full bg-[#E5A93C] animate-pulse" />
      </div>

      <div className="p-4 rounded-xl bg-[#16181D] border border-[#262931] space-y-3">
        {/* Past Reflection */}
        <div className="p-3 rounded-lg bg-[#0D0E11] border border-[#262931]/80 space-y-1">
          <span className="text-[10px] font-mono text-[#8C93A2] uppercase tracking-wider">
            Day {memory.pastDay} Reflection
          </span>
          <p className="text-xs italic font-serif text-[#8C93A2] leading-snug">
            &ldquo;{memory.pastQuote}&rdquo;
          </p>
        </div>

        {/* Transition Arrow */}
        <div className="flex justify-center text-[#E5A93C]">
          <ArrowDown className="w-4 h-4" />
        </div>

        {/* Today's Concrete Proof */}
        <div className="p-3 rounded-lg bg-[#E5A93C]/10 border border-[#E5A93C]/40 space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono text-[#E5A93C] font-semibold uppercase tracking-wider">
              Day {memory.currentDay} Milestone
            </span>
            <span className="text-[10px] font-mono text-[#22C55E]">SHIPPED ✓</span>
          </div>
          <p className="text-xs font-medium text-[#F3F4F6]">
            {memory.currentMilestone}
          </p>
        </div>

        <p className="text-[11px] text-[#8C93A2] text-center font-serif italic pt-1">
          &ldquo;Some progress is worth remembering.&rdquo;
        </p>
      </div>
    </div>
  );
}