import { REAL_IB_DATA } from '../data/realIbData';

// Weights for Final Score
const WEIGHTS = {
    SCALE_TD: 0.15,
    SIZE_FIT: 0.20,
    INDUSTRY: 0.25,
    TEAM: 0.20, // Team Experience & Structure
    REPUTATION: 0.15,
    CULTURE: 0.05,
};

export function scoreBank(bank, criteria) {
    const { industry, issueSize } = criteria;
    const targetSize = Number(issueSize) || 0; // Handle empty/invalid input

    // 1. Static Scores
    const scaleTDScore = bank.scores.scaleTD;
    const reputationScore = bank.scores.reputation;
    const cultureScore = bank.scores.culture;

    // 2. Size Fit Score
    // Calculate how well the user's issue size fits the bank's typical deal profile.
    let sizeFitScore = 0;
    const bankAvg = bank.avgIssueSize || 500;
    // Avoid division by zero
    const sizeRatio = targetSize / (bankAvg === 0 ? 500 : bankAvg);

    // Logic: 
    // - Close match (0.5x to 1.5x) -> High score
    // - Moderate match (0.1x to 3.0x) -> Med score
    // - Mismatch -> Low score
    if (sizeRatio >= 0.5 && sizeRatio <= 1.5) sizeFitScore = 1.0;
    else if (sizeRatio > 0.1 && sizeRatio < 3.0) sizeFitScore = 0.7;
    else sizeFitScore = 0.3;

    // 3. Dynamic Industry Score
    let industryKey = 'BFSI';

    if (['Finance', 'Real Estate'].includes(industry)) industryKey = 'BFSI';
    else if (industry === 'Technology' || industry.includes('Startup')) industryKey = 'Startup';
    else if (['Healthcare', 'Consumer', 'Energy'].includes(industry)) industryKey = industry;
    else industryKey = 'BFSI';

    const stats = bank.industryStats ? bank.industryStats[industryKey] : null;

    let industryScore = 0;
    let penalty = 0;

    if (!stats || !stats.total || stats.total <= 0.1) {
        // STRICT PENALTY for No Experience
        penalty = 50;
        industryScore = 0;
    } else {
        industryScore = (stats.total + (stats.avgSize || 0)) / 2;
    }

    // 4. Team Experience Score
    // Boost for Veteran Leadership + Headcount + Specialization
    const team = bank.teamStats || { avgExperience: 10, seniorBankers: 5, specialization: [] };

    // Experience: 25 years = 1.0
    const expScore = Math.min(team.avgExperience / 25, 1.0);

    // Depth: 12 MDs = 1.0
    const depthScore = Math.min(team.seniorBankers / 12, 1.0);

    // Specialization Bonus
    const hasSpec = team.specialization.some(s =>
        industryKey.includes(s) || s.includes(industryKey) || (industryKey === 'Startup' && s === 'Tech')
    );
    const specBonus = hasSpec ? 0.2 : 0;

    const teamScore = Math.min(((expScore * 0.6) + (depthScore * 0.4)) + specBonus, 1.2);

    // 5. Final Weighted Calculation
    const weightedScore =
        (scaleTDScore * WEIGHTS.SCALE_TD) +
        (sizeFitScore * WEIGHTS.SIZE_FIT) +
        (industryScore * WEIGHTS.INDUSTRY) +
        (teamScore * WEIGHTS.TEAM) +
        (reputationScore * WEIGHTS.REPUTATION) +
        (cultureScore * WEIGHTS.CULTURE);

    // Apply penalty
    let finalScore = (weightedScore * 100) - penalty;
    if (finalScore < 0) finalScore = 0;

    return {
        ...bank,
        score: finalScore.toFixed(1),
        breakdown: {
            scale: scaleTDScore.toFixed(2),
            sizeFit: sizeFitScore.toFixed(2),
            industry: industryScore.toFixed(2),
            team: teamScore.toFixed(2),
            reputation: reputationScore.toFixed(2),
            penalty: penalty > 0 ? `-${penalty} (No Exp)` : null
        }
    };
}

export function getRankedBanks(criteria) {
    const scoredBanks = REAL_IB_DATA.map(bank => scoreBank(bank, criteria));
    return scoredBanks.sort((a, b) => b.score - a.score);
}
