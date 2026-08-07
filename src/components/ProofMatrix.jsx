import React from 'react';

export default function ProofMatrix({ challenges = [], onSelectDay }) {
  // Generate 60 cells if data array is smaller or empty
  const matrixData = challenges.length === 60 
    ? challenges 
    : Array.from({ length: 60 }, (_, i) => ({
        dayNumber: i + 1,
        status: i < 11 ? 'proved' : i === 11 ? 'pending' : i === 12 ? 'rest' : 'locked'
      }));

  return (
    <div className="space-y-2.5 font-sans">
      <div className="flex items-center justify-between">
        <h3 className="text-[11px] font-mono font-medium uppercase tracking-widest text-[#8C93A2]">
          60-Day Proof Matrix
        </h3>
        <span className="text-[10px] text-[#8C93A2] font-mono">Tap day for record</span>
      </div>

      {/* 10 Columns x 6 Rows Dynamic Grid */}
      <div className="grid grid-cols-10 gap-1.5 p-3 rounded-xl bg-[#16181D] border border-[#262931]">
        {matrixData.map((item) => {
          let cellStyle = 'border-[#262931] text-[#8C93A2] bg-[#0D0E11]/50';

          if (item.status === 'proved') {
            cellStyle = 'bg-[#E5A93C] border-[#E5A93C] text-[#0D0E11] font-bold shadow-[0_0_8px_rgba(229,169,60,0.25)]';
          } else if (item.status === 'rest') {
            cellStyle = 'bg-[#2C2F36] border-[#2C2F36] text-[#8C93A2]';
          } else if (item.status === 'pending') {
            cellStyle = 'border-[#E5A93C] text-[#E5A93C] bg-[#E5A93C]/10 animate-pulse font-semibold';
          }

          return (
            <button
              key={item.dayNumber}
              onClick={() => onSelectDay && onSelectDay(item)}
              aria-label={`Day ${item.dayNumber} - Status: ${item.status}`}
              className={`aspect-square rounded-[3px] flex items-center justify-center text-[10px] font-mono border transition-all active:scale-90 ${cellStyle}`}
            >
              {item.dayNumber}
            </button>
          );
        })}
      </div>

      {/* Grid Status Legend */}
      <div className="flex items-center justify-between text-[10px] text-[#8C93A2] font-mono px-0.5 pt-0.5">
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-[2px] bg-[#E5A93C]" /> Proved
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-[2px] bg-[#2C2F36]" /> Rest
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-[2px] border border-[#E5A93C] bg-[#E5A93C]/10" /> Active
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-[2px] border border-[#262931]" /> Locked
        </span>
      </div>
    </div>
  );
}