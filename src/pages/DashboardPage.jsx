import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Navigation from '../components/Navigation';
import ProofMatrix from '../components/ProofMatrix';
import JourneyMemoryCard from '../components/JourneyMemoryCard';
import { getProfile, getChallenges } from '../lib/storage';
import { 
  ArrowRight, 
  Terminal, 
  Award, 
  RefreshCw, 
  Info, 
  Sparkles,
  Layers,
  Code2,
  ShieldCheck
} from 'lucide-react';

export default function DashboardPage() {
  const navigate = useNavigate();
  const profile = getProfile();
  const challenges = getChallenges();

  // State hooks for toggle testing empty and missed day states
  const [isMissedDay, setIsMissedDay] = useState(false);
  const [isEmptyProfile, setIsEmptyProfile] = useState(false);

  // Derive active day data
  const currentDayNum = isEmptyProfile ? 1 : 12;
  const activeChallenge = challenges.find(c => c.dayNumber === currentDayNum) || {
    dayNumber: 12,
    title: "Build a REST API",
    track: "Backend Track",
    timeEstimate: "~90 min",
    difficulty: "Intermediate",
    description: "Design and implement a JSON REST API with express or fastify. Handle route parameters, request validation, and error codes."
  };

  // Mocked memory interface for Breeth integration
  const activeMemory = {
    pastDay: 3,
    pastQuote: "Backend feels difficult.",
    currentDay: 12,
    currentMilestone: "First REST API shipped."
  };

  const handleSelectMatrixDay = (dayItem) => {
    navigate(`/day/${dayItem.dayNumber}`);
  };

  return (
    <div className="min-h-screen bg-[#0D0E11] text-[#F3F4F6] pb-32 max-w-[390px] mx-auto overflow-x-hidden">
      <Header isLanding={false} />

      <main className="px-5 pt-6 space-y-10">
        {/* TEST STATE TOGGLES (FOR PRESENTATION / REVIEW) */}
        <div className="p-2.5 rounded-lg bg-[#16181D] border border-[#262931] space-y-2 text-[10px] font-mono">
          <div className="flex items-center justify-between text-[#8C93A2]">
            <span className="flex items-center gap-1"><Info className="w-3 h-3 text-[#E5A93C]" /> UI State Testing Controls</span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <button
              onClick={() => { setIsMissedDay(!isMissedDay); setIsEmptyProfile(false); }}
              className={`px-2 py-1 rounded border transition-all ${
                isMissedDay ? 'bg-[#E5A93C] text-[#0D0E11] border-[#E5A93C] font-bold' : 'bg-[#0D0E11] text-[#8C93A2] border-[#262931]'
              }`}
            >
              {isMissedDay ? 'Missed Day: ON' : 'Test Missed Day'}
            </button>
            <button
              onClick={() => { setIsEmptyProfile(!isEmptyProfile); setIsMissedDay(false); }}
              className={`px-2 py-1 rounded border transition-all ${
                isEmptyProfile ? 'bg-[#E5A93C] text-[#0D0E11] border-[#E5A93C] font-bold' : 'bg-[#0D0E11] text-[#8C93A2] border-[#262931]'
              }`}
            >
              {isEmptyProfile ? 'Empty State: ON' : 'Test Empty State'}
            </button>
          </div>
        </div>

        {/* 1. GREETING & FIRST VIEWPORT PROOF HEADER */}
        {isEmptyProfile ? (
          <section className="space-y-3">
            <div className="text-[11px] font-mono uppercase tracking-widest text-[#E5A93C]">
              Welcome Akash
            </div>
            <h1 className="font-serif text-2xl font-normal text-[#F3F4F6]">
              Your journey starts here.
            </h1>
            <p className="text-xs text-[#8C93A2] leading-relaxed font-sans">
              No builds yet. No public proof yet. Your first piece of career evidence is one build away.
            </p>
          </section>
        ) : (
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono text-[#8C93A2] uppercase tracking-widest">
                  Good Evening, Akash
                </span>
                <h1 className="font-serif text-2xl font-normal text-[#F3F4F6]">
                  Day {currentDayNum} of {profile.totalDays}
                </h1>
              </div>
              <div className="px-2.5 py-1 rounded bg-[#E5A93C]/10 border border-[#E5A93C]/30 text-[10px] font-mono text-[#E5A93C] font-semibold">
                ACTIVE ARC
              </div>
            </div>

            {/* Evidence Stat Counter */}
            <div className="grid grid-cols-3 gap-2 py-3 px-3 bg-[#16181D] border border-[#262931] rounded-xl text-center font-mono">
              <div className="space-y-0.5">
                <div className="text-base font-bold text-[#F3F4F6]">12</div>
                <div className="text-[9px] text-[#8C93A2] uppercase tracking-wider">Builds</div>
              </div>
              <div className="space-y-0.5 border-x border-[#262931]">
                <div className="text-base font-bold text-[#F3F4F6]">8</div>
                <div className="text-[9px] text-[#8C93A2] uppercase tracking-wider">Skills</div>
              </div>
              <div className="space-y-0.5">
                <div className="text-base font-bold text-[#E5A93C]">11</div>
                <div className="text-[9px] text-[#8C93A2] uppercase tracking-wider">Proofs</div>
              </div>
            </div>
          </section>
        )}

        {/* 2. MISSED DAY NOTICE (GRACEFUL STATE) */}
        {isMissedDay && !isEmptyProfile && (
          <section className="p-4 rounded-xl bg-[#16181D] border border-[#E5A93C]/40 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-semibold text-[#E5A93C] uppercase tracking-wider">
                You missed yesterday
              </span>
              <RefreshCw className="w-3.5 h-3.5 text-[#E5A93C]" />
            </div>
            <p className="text-xs text-[#8C93A2] leading-snug">
              Your progress is still here. No lost streaks or reset counters. Continue with today&apos;s build.
            </p>
          </section>
        )}

        {/* 3. TODAY'S BUILD (PRIMARY CTA SECTION) */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-[11px] font-mono font-medium uppercase tracking-widest text-[#8C93A2]">
              Today&apos;s Build
            </h2>
            <span className="text-[10px] font-mono text-[#E5A93C]">DAY {currentDayNum}</span>
          </div>

          <div className="p-5 rounded-xl bg-[#16181D] border border-[#262931] space-y-4">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-[#0D0E11] border border-[#262931] text-[10px] font-mono text-[#E5A93C]">
                  {activeChallenge.track}
                </span>
                <span className="text-[10px] font-mono text-[#8C93A2]">
                  {activeChallenge.timeEstimate}
                </span>
                <span className="text-[10px] font-mono text-[#8C93A2]">
                  • {activeChallenge.difficulty}
                </span>
              </div>
              <h3 className="font-serif text-xl font-medium text-[#F3F4F6]">
                {activeChallenge.title}
              </h3>
              <p className="text-xs text-[#8C93A2] leading-relaxed">
                {activeChallenge.description}
              </p>
            </div>

            <Link
              to={`/day/${currentDayNum}`}
              className="w-full h-12 bg-[#E5A93C] hover:bg-[#d49a33] text-[#0D0E11] font-semibold text-xs uppercase tracking-wider rounded-lg flex items-center justify-center gap-2 transition-all shadow-[0_4px_20px_rgba(229,169,60,0.18)] active:scale-[0.98]"
            >
              <span>{isEmptyProfile ? 'Start Day 1 Build' : "Start Today's Build"}</span>
              <ArrowRight className="w-4 h-4 stroke-[2.5]" />
            </Link>
          </div>
        </section>

        {/* 4. YOUR JOURNEY REMEMBERS (BREETH COMPONENT) */}
        {!isEmptyProfile && <JourneyMemoryCard memory={activeMemory} />}

        {/* 5. 60-DAY PROOF MATRIX */}
        <section className="space-y-3">
          <ProofMatrix 
            challenges={isEmptyProfile ? [] : challenges} 
            onSelectDay={handleSelectMatrixDay}
          />
          <p className="text-[11px] text-[#8C93A2] leading-relaxed font-sans px-0.5">
            Tap any completed day to inspect shipped code and public proof logs.
          </p>
        </section>

        {/* 6. CAREER SIGNAL & ACHIEVEMENTS */}
        {!isEmptyProfile && (
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-[11px] font-mono font-medium uppercase tracking-widest text-[#8C93A2]">
                Career Signal
              </h2>
              <span className="text-[10px] font-mono text-[#8C93A2]">4 Signals Earned</span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="p-3 rounded-xl bg-[#16181D] border border-[#262931] space-y-1">
                <div className="p-1.5 rounded bg-[#0D0E11] border border-[#262931] text-[#E5A93C] w-fit">
                  <Terminal className="w-3.5 h-3.5" />
                </div>
                <div className="text-xs font-medium text-[#F3F4F6] pt-1">First API Shipped</div>
                <div className="text-[10px] text-[#8C93A2]">REST endpoint verified</div>
              </div>

              <div className="p-3 rounded-xl bg-[#16181D] border border-[#262931] space-y-1">
                <div className="p-1.5 rounded bg-[#0D0E11] border border-[#262931] text-[#E5A93C] w-fit">
                  <ShieldCheck className="w-3.5 h-3.5" />
                </div>
                <div className="text-xs font-medium text-[#F3F4F6] pt-1">7-Day Build Arc</div>
                <div className="text-[10px] text-[#8C93A2]">Unbroken shipping</div>
              </div>

              <div className="p-3 rounded-xl bg-[#16181D] border border-[#262931] space-y-1">
                <div className="p-3 rounded-xl bg-[#16181D] border border-[#262931] space-y-1">
                <div className="p-1.5 rounded bg-[#0D0E11] border border-[#262931] text-[#E5A93C] w-fit">
                  <Code2 className="w-3.5 h-3.5" />
                </div>
                <div className="text-xs font-medium text-[#F3F4F6] pt-1">First Public PR</div>
                <div className="text-[10px] text-[#8C93A2]">GitHub repository linked</div>
              </div>
              </div>

              <div className="p-3 rounded-xl bg-[#16181D] border border-[#262931] space-y-1">
                <div className="p-1.5 rounded bg-[#0D0E11] border border-[#262931] text-[#E5A93C] w-fit">
                  <Layers className="w-3.5 h-3.5" />
                </div>
                <div className="text-xs font-medium text-[#F3F4F6] pt-1">Backend Builder</div>
                <div className="text-[10px] text-[#8C93A2]">Core track verified</div>
              </div>
            </div>
          </section>
        )}
      </main>

      <Navigation />
    </div>
  );
}