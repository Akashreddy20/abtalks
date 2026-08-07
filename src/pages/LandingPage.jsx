import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Navigation from '../components/Navigation';
import ProofMatrix from '../components/ProofMatrix';
import { getChallenges } from '../lib/storage';
import { ArrowRight, ChevronDown, ShieldCheck, Hammer, Share2, Briefcase } from 'lucide-react';

export default function LandingPage() {
  const challenges = getChallenges();

  return (
    <div className="min-h-screen bg-[#0D0E11] text-[#F3F4F6] pb-32 max-w-[390px] mx-auto overflow-x-hidden selection:bg-[#E5A93C]/20">
      <Header isLanding={true} />

      <main className="px-5 pt-8 space-y-14">
        {/* 1. EDITORIAL HERO SECTION */}
        <section className="space-y-6">
          <div className="inline-flex items-center gap-2 text-[11px] font-mono text-[#E5A93C] uppercase tracking-widest font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E5A93C] animate-pulse" />
            60-Day College Coding Challenge
          </div>

          <div className="space-y-4">
            <h1 className="font-serif text-[34px] leading-[1.12] font-normal tracking-tight text-[#F3F4F6]">
              Stop maintaining streaks.<br />
              <span className="italic text-[#E5A93C]">Accumulate evidence.</span>
            </h1>
            <p className="text-[#8C93A2] text-sm leading-relaxed font-sans max-w-[350px]">
              60 days of building real things, sharing your work, and creating proof you can show recruiters.
            </p>
          </div>

          <div className="space-y-3 pt-2">
            <Link
              to="/day/12"
              className="w-full h-12 px-5 bg-[#E5A93C] hover:bg-[#d49a33] text-[#0D0E11] font-semibold text-xs uppercase tracking-wider rounded-lg flex items-center justify-center gap-2 transition-all shadow-[0_4px_20px_rgba(229,169,60,0.18)] active:scale-[0.98]"
            >
              <span>Start Today&apos;s Challenge</span>
              <ArrowRight className="w-4 h-4 stroke-[2.5]" />
            </Link>
            <Link
              to="/dashboard"
              className="w-full h-11 px-4 bg-[#16181D] hover:bg-[#1f222a] border border-[#262931] text-[#F3F4F6] font-medium text-xs rounded-lg flex items-center justify-center transition-all text-center"
            >
              View Student Dashboard
            </Link>
          </div>
        </section>

        {/* 2. PROOF LOOP SECTION (Simplified Language) */}
        <section className="space-y-6 pt-2">
          <div className="space-y-1">
            <h2 className="text-[11px] font-mono font-medium uppercase tracking-widest text-[#8C93A2]">
              The Daily Method
            </h2>
            <p className="font-serif text-xl text-[#F3F4F6]">How Each Day Works</p>
          </div>

          <div className="space-y-3">
            {/* Step 01 */}
            <div className="p-4 rounded-xl bg-[#16181D] border border-[#262931] space-y-1">
              <span className="font-mono text-[#E5A93C] font-semibold text-xs tracking-wider">01 — LEARN</span>
              <p className="text-sm font-medium text-[#F3F4F6]">Understand today&apos;s concept.</p>
            </div>

            <div className="flex justify-center text-[#262931]">
              <ChevronDown className="w-4 h-4" />
            </div>

            {/* Step 02 */}
            <div className="p-4 rounded-xl bg-[#16181D] border border-[#262931] space-y-1">
              <span className="font-mono text-[#E5A93C] font-semibold text-xs tracking-wider">02 — BUILD</span>
              <p className="text-sm font-medium text-[#F3F4F6]">Turn the concept into something real.</p>
            </div>

            <div className="flex justify-center text-[#262931]">
              <ChevronDown className="w-4 h-4" />
            </div>

            {/* Step 03 */}
            <div className="p-4 rounded-xl bg-[#16181D] border border-[#E5A93C]/40 bg-[#E5A93C]/[0.02] space-y-1">
              <span className="font-mono text-[#E5A93C] font-semibold text-xs tracking-wider">03 — PROVE</span>
              <p className="text-sm font-medium text-[#F3F4F6]">Ship it and show your work.</p>
            </div>
          </div>
        </section>

        {/* 3. PROOF MATRIX SHOWCASE */}
        <section className="space-y-4 pt-2">
          <ProofMatrix challenges={challenges} />
          <p className="text-xs text-[#8C93A2] leading-relaxed font-sans px-0.5">
            Your 60-day contribution graph. Every filled tile represents a piece of public evidence built and shipped.
          </p>
        </section>

        {/* 4. WHY ABTALKS (OUTCOMES) */}
        <section className="space-y-6 pt-2">
          <div className="space-y-1">
            <h2 className="text-[11px] font-mono font-medium uppercase tracking-widest text-[#8C93A2]">
              Why ABTalks
            </h2>
            <p className="font-serif text-xl text-[#F3F4F6]">Built for Career Signal</p>
          </div>

          <div className="space-y-3">
            <div className="p-4 rounded-xl bg-[#16181D] border border-[#262931] flex items-start gap-3.5">
              <div className="p-2 rounded bg-[#0D0E11] border border-[#262931] text-[#E5A93C] shrink-0 mt-0.5">
                <Hammer className="w-4 h-4" />
              </div>
              <div className="space-y-1">
                <h3 className="text-xs font-mono uppercase tracking-wider text-[#E5A93C] font-semibold">BUILD</h3>
                <p className="text-sm font-medium text-[#F3F4F6]">Build real things.</p>
                <p className="text-xs text-[#8C93A2] leading-relaxed">
                  Focus on shipping functional software instead of solving abstract multiple-choice questions.
                </p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#16181D] border border-[#262931] flex items-start gap-3.5">
              <div className="p-2 rounded bg-[#0D0E11] border border-[#262931] text-[#E5A93C] shrink-0 mt-0.5">
                <Share2 className="w-4 h-4" />
              </div>
              <div className="space-y-1">
                <h3 className="text-xs font-mono uppercase tracking-wider text-[#E5A93C] font-semibold">PROVE</h3>
                <p className="text-sm font-medium text-[#F3F4F6]">Publish your work.</p>
                <p className="text-xs text-[#8C93A2] leading-relaxed">
                  Every project links to public repositories, live links, and written engineering logs.
                </p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#16181D] border border-[#262931] flex items-start gap-3.5">
              <div className="p-2 rounded bg-[#0D0E11] border border-[#262931] text-[#E5A93C] shrink-0 mt-0.5">
                <Briefcase className="w-4 h-4" />
              </div>
              <div className="space-y-1">
                <h3 className="text-xs font-mono uppercase tracking-wider text-[#E5A93C] font-semibold">BECOME</h3>
                <p className="text-sm font-medium text-[#F3F4F6]">Leave with a public engineering portfolio.</p>
                <p className="text-xs text-[#8C93A2] leading-relaxed">
                  Finish the challenge with concrete evidence of engineering ability to share with teams and recruiters.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="pt-4">
          <Link
            to="/day/12"
            className="w-full h-12 px-5 bg-[#E5A93C] hover:bg-[#d49a33] text-[#0D0E11] font-semibold text-xs uppercase tracking-wider rounded-lg flex items-center justify-center gap-2 transition-all shadow-md active:scale-[0.98]"
          >
            <span>Lock In Day 12 Proof</span>
            <ShieldCheck className="w-4 h-4" />
          </Link>
        </section>
      </main>

      <Navigation />
    </div>
  );
}