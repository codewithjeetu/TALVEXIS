import { LEARNING_RECOMMENDATIONS } from '../data/mockData';

/**
 * Deterministic rule-based match calculation between student skills and required skills.
 * Not an AI model — compares recorded skill levels against target requirements.
 */
export function computeSkillMatchPercent(studentSkills = [], requiredSkills = []) {
  if (!requiredSkills.length) return 75;
  const skillMap = new Map(
    studentSkills.map((s) => [s.name.toLowerCase(), Number(s.level) || 0])
  );

  let totalScore = 0;
  requiredSkills.forEach((req) => {
    const level = skillMap.get(req.toLowerCase());
    if (level !== undefined) {
      totalScore += Math.min(100, Math.max(40, level));
    } else {
      // Partial credit if closely named skill exists
      const partial = studentSkills.find(
        (s) =>
          s.name.toLowerCase().includes(req.toLowerCase()) ||
          req.toLowerCase().includes(s.name.toLowerCase())
      );
      totalScore += partial ? Math.min(100, partial.level) : 25;
    }
  });

  return Math.round(totalScore / requiredSkills.length);
}

/**
 * Evaluates a student's readiness for a given career track and identifies missing/below-target skills.
 */
export function evaluateCareerTrack(studentSkills = [], track) {
  const skillMap = new Map(
    studentSkills.map((s) => [s.name.toLowerCase(), s])
  );

  const items = track.requirements.map((req) => {
    const found = skillMap.get(req.skill.toLowerCase());
    const currentLevel = found ? Number(found.level) || 0 : 0;
    const gap = Math.max(0, req.targetLevel - currentLevel);
    const ratio = Math.min(1, currentLevel / req.targetLevel);
    return {
      skill: req.skill,
      targetLevel: req.targetLevel,
      currentLevel,
      gap,
      verified: Boolean(found?.verified),
      isMet: currentLevel >= req.targetLevel,
      isMissing: currentLevel === 0,
      ratio,
    };
  });

  const readinessPercent = items.length
    ? Math.round((items.reduce((acc, item) => acc + item.ratio, 0) / items.length) * 100)
    : 0;

  const missingOrWeak = items.filter((item) => !item.isMet);
  const weakSkillNames = new Set(missingOrWeak.map((m) => m.skill.toLowerCase()));

  const recommendedCourses = LEARNING_RECOMMENDATIONS.filter((course) =>
    course.targetSkills.some((sk) => weakSkillNames.has(sk.toLowerCase()))
  );

  return {
    track,
    readinessPercent,
    items,
    missingOrWeak,
    metSkills: items.filter((item) => item.isMet),
    recommendedCourses,
  };
}

/**
 * Ranks career tracks by computed readiness and generates clear rule-based explanations.
 */
export function rankCareerTracks(studentSkills = [], tracks = [], assessmentResult = null) {
  return tracks
    .map((track) => {
      const evaluation = evaluateCareerTrack(studentSkills, track);
      const metNames = evaluation.metSkills.map((m) => m.skill);
      const gapNames = evaluation.missingOrWeak.map((m) => m.skill);

      let reason = '';
      if (metNames.length > 0) {
        reason = `You already meet target benchmarks in ${metNames.join(', ')}.`;
      } else {
        reason = 'Matches your foundational coursework and active skill track.';
      }
      if (gapNames.length > 0) {
        reason += ` Strengthening ${gapNames.slice(0, 2).join(' and ')} will raise your readiness above ${Math.min(95, evaluation.readinessPercent + 15)}%.`;
      } else {
        reason += ' You satisfy all core skill benchmarks for this role.';
      }

      if (assessmentResult) {
        reason += ` (Incorporates your ${assessmentResult.overallPct}% skill assessment results.)`;
      }

      return {
        ...evaluation,
        reason,
      };
    })
    .sort((a, b) => b.readinessPercent - a.readinessPercent);
}

/**
 * Computes student profile completion percentage cleanly across profile sections.
 */
export function computeProfileCompletion(user) {
  if (!user) return 0;
  let score = 20; // Account basics
  if (user.department?.trim()) score += 10;
  if (user.semester?.trim()) score += 10;
  if (user.bio?.trim()) score += 15;
  if ((user.skills || []).length >= 4) score += 15;
  if ((user.portfolio || []).length >= 1) score += 15;
  if ((user.certifications || []).length >= 1) score += 10;
  if ((user.achievements || []).length >= 1) score += 5;
  return Math.min(100, score);
}
