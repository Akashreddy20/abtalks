import React, { useState } from 'react';
import Header from '../components/Header';
import Navigation from '../components/Navigation';
import { getChallenges, getProfile, saveProof } from '../lib/storage';
import { 
  Terminal, CheckCircle2, ShieldCheck, ExternalLink, 
  Sparkles, X, Clock, FileCode2, Share2 
} from 'lucide-react';

export default function DayChallengePage() {
  const [challenges, setChallenges] = useState(getChallenges());
  const [profile, setProfile] = useState(getProfile());
  const challenge = challenges.find((c) => c.dayNumber === 12) || challenges[0];

  const [githubUrl, setGithubUrl] = useState('');
  const [linkedinUrl, setLinkedinUrl] = useState('');
  const [reflection, setReflection] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const isCompleted = challenge.status === 'proved';

  const handleSubmitProof = (e) => {
    e.preventDefault();
    if (githubUrl && linkedinUrl) {
      const { updatedChallenges, updatedProfile } = saveProof(
        12,
        githubUrl,
        linkedinUrl,
        reflection || 'Successfully implemented resilience circuit breaker state transitions.'
      );
      setChallenges(updatedChallenges);
      setProfile(updatedProfile);
      setIsModalOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0D0E11] text-[#F3F4F6] pb-24 max-w-[390px] mx-auto">
      <Header provedCount={profile.daysProvedCount} totalDays={profile.totalDays} />

      <main className="px-5 pt-5 space-y-6">
        {/* Challenge Header */}
        <div className="space-y-2">
          <div className="flex items-center justify-between font-mono text-xs">
            <span className="text-[#E5A93C] font-semibold">DAY 12 OF 60</span>
            <span className="text-[#8C93A2] flex items-center gap-1">
              <Clock className="w-3 h-3" /> {challenge.estimatedTime}
            </span>
          </div>
          <h1 className="font-serif text-2xl leading-tight font-normal text-[#F3F4F6]">
            {challenge.title}
          </h1>
        </div>

        {/* Editorial Brief */}
        <div className="space-y-3 border-l-2 border-[#E5A93C] pl-4 py-1">
          <p className="text-xs leading-relaxed text-[#8C93A2]">
            {challenge.brief}
          </p>
        </div>

        {/* What to Build Requirements */}
        <div className="p-4 rounded-xl bg-[#16181D] border border-[#262931] space-y-3">
          <div className="flex items-center gap-2 text-xs font-mono text-[#F3F4F6] uppercase tracking-wider">
            <Terminal className="w-4 h-4 text-[#E5A93C]" />
            Architecture Requirements
          </div>
          <ul className="space-y-2 text-xs text-[#8C93A2]">
            {challenge.requirements.map((req, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-[#E5A93C] font-mono">{idx + 1}.</span>
                <span>{req}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Definition of Done Criteria */}
        <div className="p-4 rounded-xl bg-[#16181D] border border-[#262931] space-y-3">
          <div className="flex items-center gap-2 text-xs font-mono text-[#F3F4F6] uppercase tracking-wider">
            <CheckCircle2 className="w-4 h-4 text-[#22C55E]" />
            Definition of Done
          </div>
          <ul className="space-y-2 text-xs text-[#8C93A2]">
            {challenge.definitionOfDone.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-[#22C55E] font-mono">&check;</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Completion Satisfying Banner */}
        {isCompleted ? (
          <div className="p-4 rounded-xl bg-[#E5A93C]/10 border border-[#E5A93C] space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#E5A93C]">
              <Sparkles className="w-4 h-4" />
              DAY 12 PROOF STAMPED & VERIFIED
            </div>
            <p className="text-xs text-[#F3F4F6] italic font-serif">
              &ldquo;{challenge.artifact?.reflection}&rdquo;
            </p>
            <div className="space-y-1.5 pt-1 text-xs font-mono">
              <a
                href={challenge.artifact?.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 text-[#E5A93C] hover:underline truncate"
              >
                <FileCode2 className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{challenge.artifact?.githubUrl}</span>
                <ExternalLink className="w-3 h-3 shrink-0" />
              </a>
              <a
                href={challenge.artifact?.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 text-[#E5A93C] hover:underline truncate"
              >
                <Share2 className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{challenge.artifact?.linkedinUrl}</span>
                <ExternalLink className="w-3 h-3 shrink-0" />
              </a>
            </div>
          </div>
        ) : (
          <button
            onClick={() => setIsModalOpen(true)}
            className="w-full py-3.5 px-4 bg-[#E5A93C] hover:bg-[#d49a33] text-[#0D0E11] font-medium text-xs rounded-lg flex items-center justify-center gap-2 transition-all shadow-md active:scale-[0.98]"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Submit Day 12 Proof</span>
          </button>
        )}
      </main>

      {/* Submission Modal Sheet */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-end justify-center p-0">
          <div className="w-full max-w-[390px] bg-[#16181D] border-t border-[#262931] rounded-t-2xl p-5 space-y-4 animate-in slide-in-from-bottom duration-200">
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-base text-[#F3F4F6]">Stamp Day 12 Proof</h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1 text-[#8C93A2] hover:text-[#F3F4F6]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmitProof} className="space-y-3.5">
              <div className="space-y-1">
                <label className="text-[11px] font-mono text-[#8C93A2]">
                  GitHub Repository / Commit URL *
                </label>
                <input
                  type="url"
                  required
                  placeholder="https://github.com/username/repo"
                  value={githubUrl}
                  onChange={(e) => setGithubUrl(e.target.value)}
                  className="w-full px-3 py-2 bg-[#0D0E11] border border-[#262931] rounded text-xs text-[#F3F4F6] focus:outline-none focus:border-[#E5A93C]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-mono text-[#8C93A2]">
                  LinkedIn Post URL *
                </label>
                <input
                  type="url"
                  required
                  placeholder="https://linkedin.com/posts/..."
                  value={linkedinUrl}
                  onChange={(e) => setLinkedinUrl(e.target.value)}
                  className="w-full px-3 py-2 bg-[#0D0E11] border border-[#262931] rounded text-xs text-[#F3F4F6] focus:outline-none focus:border-[#E5A93C]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-mono text-[#8C93A2]">
                  Micro Reflection (What broke or clicked?)
                </label>
                <textarea
                  rows={2}
                  placeholder="Circuit breaker state machine worked after handling async timeouts..."
                  value={reflection}
                  onChange={(e) => setReflection(e.target.value)}
                  className="w-full px-3 py-2 bg-[#0D0E11] border border-[#262931] rounded text-xs text-[#F3F4F6] focus:outline-none focus:border-[#E5A93C] resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-[#E5A93C] text-[#0D0E11] font-medium text-xs rounded flex items-center justify-center gap-2"
              >
                <span>Confirm & Stamp Artifact</span>
              </button>
            </form>
          </div>
        </div>
      )}

      <Navigation />
    </div>
  );
}