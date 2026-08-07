export const INITIAL_STUDENT_PROFILE = {
  id: 'std_01',
  name: 'Aarav Sharma',
  college: 'IIT Madras',
  targetRole: 'Full Stack Engineer',
  startDate: '2026-07-28',
  currentStreak: 4,
  daysProvedCount: 11,
  totalDays: 60,
  githubHandle: 'aaravsharma-dev',
  linkedinHandle: 'in/aaravsharma-tech',
  achievements: [
    { id: 'ach_1', title: 'First Proof', icon: 'ShieldCheck', date: 'Day 1', description: 'Locked in first verified submission' },
    { id: 'ach_2', title: 'Architect Mindset', icon: 'Layers', date: 'Day 5', description: 'Submitted full system design blueprint' },
    { id: 'ach_3', title: '4-Day Streak', icon: 'Flame', date: 'Day 10', description: 'Maintained consistent output' },
    { id: 'ach_4', title: 'Master of Rest', icon: 'Moon', date: 'Day 11', description: 'Took intentional rest without breaking arc' },
  ]
};

export const INITIAL_CHALLENGES = Array.from({ length: 60 }, (_, i) => {
  const day = i + 1;
  let status = 'locked';
  let artifact = null;

  if (day <= 10) {
    status = 'proved';
    artifact = {
      githubUrl: `https://github.com/aaravsharma-dev/abtalks-day-${day}`,
      linkedinUrl: `https://linkedin.com/posts/aaravsharma-day${day}-proof`,
      reflection: `Implemented robust async handlers and unit coverage for Day ${day}.`,
      submittedAt: new Date(Date.now() - (12 - day) * 86400000).toISOString()
    };
  } else if (day === 11) {
    status = 'rest'; // Missed day handled non-punitively
  } else if (day === 12) {
    status = 'pending';
  }

  return {
    dayNumber: day,
    title: day === 12 
      ? 'Build a Resilience Circuit Breaker in TypeScript' 
      : `System Design & Core Primitive #${day}`,
    category: day % 2 === 0 ? 'Backend Systems' : 'Frontend Performance',
    estimatedTime: '45 mins',
    brief: day === 12 
      ? 'Distributed microservices inevitably experience transient failures. A circuit breaker wraps remote service calls in a state machine (Closed, Open, Half-Open) to prevent cascading failures across networks.'
      : 'Core conceptual brief and foundational architecture requirements for this challenge.',
    requirements: [
      'Implement CircuitBreaker class with Closed, Open, and Half-Open states',
      'Configure failure rate threshold limit and cooldown window timeout',
      'Write unit tests simulating network timeouts and graceful service recovery',
      'Document public interface and failure recovery flow'
    ],
    definitionOfDone: [
      'CircuitBreaker class exported with zero external runtime dependencies',
      '100% test coverage for state transition logic',
      'GitHub repository public with clean README',
      'LinkedIn post detailing key architectural learnings'
    ],
    status,
    artifact
  };
});