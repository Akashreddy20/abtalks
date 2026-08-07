import { INITIAL_STUDENT_PROFILE, INITIAL_CHALLENGES } from '../data/mockData';

const PROFILE_KEY = 'abtalks_profile_v1';
const CHALLENGES_KEY = 'abtalks_challenges_v1';

export const getProfile = () => {
  const data = localStorage.getItem(PROFILE_KEY);
  return data ? JSON.parse(data) : INITIAL_STUDENT_PROFILE;
};

export const getChallenges = () => {
  const data = localStorage.getItem(CHALLENGES_KEY);
  return data ? JSON.parse(data) : INITIAL_CHALLENGES;
};

export const saveProof = (dayNumber, githubUrl, linkedinUrl, reflection) => {
  const challenges = getChallenges();
  const profile = getProfile();

  const updatedChallenges = challenges.map(c => {
    if (c.dayNumber === dayNumber) {
      return {
        ...c,
        status: 'proved',
        artifact: {
          githubUrl,
          linkedinUrl,
          reflection,
          submittedAt: new Date().toISOString()
        }
      };
    }
    return c;
  });

  const updatedProfile = {
    ...profile,
    daysProvedCount: profile.daysProvedCount + 1,
    currentStreak: profile.currentStreak + 1
  };

  localStorage.setItem(CHALLENGES_KEY, JSON.stringify(updatedChallenges));
  localStorage.setItem(PROFILE_KEY, JSON.stringify(updatedProfile));

  return { updatedChallenges, updatedProfile };
};

export const resetToState = (type) => {
  let profile = { ...INITIAL_STUDENT_PROFILE };
  let challenges = [...INITIAL_CHALLENGES];

  if (type === 'zero') {
    profile.daysProvedCount = 0;
    profile.currentStreak = 0;
    challenges = challenges.map(c => ({
      ...c,
      status: c.dayNumber === 1 ? 'pending' : 'locked',
      artifact: null
    }));
  } else if (type === 'missed') {
    profile.currentStreak = 0;
    challenges = challenges.map(c => {
      if (c.dayNumber < 11) return { ...c, status: 'proved' };
      if (c.dayNumber === 11) return { ...c, status: 'rest', artifact: null };
      if (c.dayNumber === 12) return { ...c, status: 'pending', artifact: null };
      return { ...c, status: 'locked', artifact: null };
    });
  }

  localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  localStorage.setItem(CHALLENGES_KEY, JSON.stringify(challenges));
  window.location.reload();
};