import React from 'react';
import { ArrowDown, CheckCircle2, ShieldCheck, Cpu, Code2 } from 'lucide-react';

export default function ProofMemoryCard({ 
  dayNumber = 12, 
  totalDays = 60,
  builds = 12,
  skills = 8,
  proofs = 11,
  pastMemory = { day: 3, text: "Backend feels difficult." },
  todayMilestone = "First REST API shipped."
}) {
  const progressPercent = Math.round((dayNumber / totalDays) * 100);

  return (
    <div className="w-full max-w-[350px] mx-auto bg-[#16181D] border border-[#262931] rounded-2xl p-5 text-[#F3F4F6] space-y-5 shadow-xl font-sans">
      {/* Header & Progress Bar */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between text-xs font-mono">
          <span className="text-[#E5A93C] font-semibold tracking-wider uppercase">
            DAY {dayNumber} OF {totalDays}
          </span>
          <span className="text-[#8C93A2]">{progressPercent}% Arc</span>
        </div>

        {/* Minimalist Progress Track */}
        <div className="h-2 w-full bg-[#0D0E11] border border-[#262931] rounded-full overflow-hidden p-0.5">
          <div 
            className="h-full bg-[#E5A93C] rounded-full transition-all duration-500 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Stats Counter Bar */}
      <div className="grid grid-cols-3 gap-2 py-2 px-3 bg-[#0D0E11] border border-[#262931] rounded-lg text-center font-mono">
        <div>
          <div className="text-sm font-bold text-[#F3F4F6]">{builds}</div>
          <div className="text-[10px] text-[#8C93A2] uppercase">Builds</div>
        </div>
        <div className="border-x border-[#262931]">
          <div className="text-sm font-bold text-[#F3F4F6]">{skills}</div>
          <div className="text-[10px] text-[#8C93A2] uppercase">Skills</div>
        </div>
        <div>
          <div className="text-sm font-bold text-[#E5A93C]">{proofs}</div>
          <div className="text-[10px] text-[#8C93A2] uppercase">Proofs</div>
        </div>
      </div>

      <hr className="border-[#262931]" />

      {/* "Your Journey Remembers" Editorial Arc */}
      <div className="space-y-3">
        <div className="text-[11px] font-mono uppercase tracking-wider text-[#8C93A2] flex items-center justify-between">
          <span>Your Journey Remembers</span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#E5A93C]" />
        </div>

        <div className="space-y-2 pl-1">
          {/* Past Reflection */}
          <div className="p-3 rounded-lg bg-[#0D0E11] border border-[#262931]/80 space-y-1">
            <span className="text-[10px] font-mono text-[#8C93A2]">Day {pastMemory.day} Reflection</span>
            <p className="text-xs italic font-serif text-[#8C93A2]">
              &ldquo;{pastMemory.text}&rdquo;
            </p>
          </div>

          {/* Connector Arrow */}
          <div className="flex justify-center text-[#E5A93C] py-0.5">
            <ArrowDown className="w-4 h-4 animate-bounce" />
          </div>

          {/* Today's Concrete Proof */}
          <div className="p-3 rounded-lg bg-[#E5A93C]/10 border border-[#E5A93C]/40 space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono text-[#E5A93C] font-semibold">Today&apos;s Proof</span>
              <CheckCircle2 className="w-3.5 h-3.5 text-[#22C55E]" />
            </div>
            <p className="text-xs font-medium text-[#F3F4F6]">
              {todayMilestone}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}