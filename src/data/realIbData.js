export const REAL_IB_DATA = [
    {
        id: 'kotak',
        name: 'Kotak Mahindra Capital',
        scores: { scaleTD: 0.95, scale2Y: 0.98, reputation: 0.90, culture: 0.75 },
        industryStats: {
            BFSI: { total: 2.5, avgSize: 0.9 },
            Startup: { total: 1.8, avgSize: 0.8 },
            Healthcare: { total: 1.5, avgSize: 1.2 },
            Consumer: { total: 2.0, avgSize: 1.0 },
            Energy: { total: 0.5, avgSize: 2.0 },
        },
        teamStats: {
            headcount: 85, // Est. Investment Banking staff
            seniorBankers: 12, // MDs and Directors
            avgExperience: 22, // Leadership Avg Exp (Ramesh S. 25+ yrs)
            specialization: ['BFSI', 'Consumer', 'Tech'], // Dedicated teams
        },
        avgIssueSize: 3200,
    },
    {
        id: 'jefferies',
        name: 'Jefferies India',
        scores: { scaleTD: 0.88, scale2Y: 0.95, reputation: 0.92, culture: 0.60 },
        industryStats: {
            BFSI: { total: 0.5, avgSize: 1.5 },
            Startup: { total: 2.0, avgSize: 1.5 },
            Healthcare: { total: 2.5, avgSize: 1.8 },
            Consumer: { total: 1.0, avgSize: 1.2 },
            Energy: { total: 0.0, avgSize: 0 },
        },
        teamStats: {
            headcount: 40, // Leaner, high impact
            seniorBankers: 6, // Ashish Jhaveri + others
            avgExperience: 18,
            specialization: ['Tech', 'Healthcare'],
        },
        avgIssueSize: 4500,
    },
    {
        id: 'morgan_stanley',
        name: 'Morgan Stanley',
        scores: { scaleTD: 0.92, scale2Y: 0.90, reputation: 0.98, culture: 0.70 },
        industryStats: {
            BFSI: { total: 0.8, avgSize: 2.5 },
            Startup: { total: 2.0, avgSize: 4.0 },
            Healthcare: { total: 1.5, avgSize: 3.0 },
            Consumer: { total: 1.0, avgSize: 2.5 },
            Energy: { total: 1.5, avgSize: 5.0 },
        },
        teamStats: {
            headcount: 60,
            seniorBankers: 10, // Kamal Yadav, Sachin Wagle, Sanjay Shah
            avgExperience: 25, // Veterans (1996/1999 joins)
            specialization: ['Tech', 'Energy', 'Generalist'],
        },
        avgIssueSize: 6000,
    },
    {
        id: 'icici',
        name: 'ICICI Securities',
        scores: { scaleTD: 0.82, scale2Y: 0.75, reputation: 0.70, culture: 0.50 },
        industryStats: {
            BFSI: { total: 2.1, avgSize: 0.7 },
            Startup: { total: 1.1, avgSize: 0.8 },
            Healthcare: { total: 1.0, avgSize: 0.9 },
            Consumer: { total: 1.5, avgSize: 0.8 },
            Energy: { total: 1.2, avgSize: 1.5 },
        },
        teamStats: {
            headcount: 100, // Large retail/institutional team
            seniorBankers: 15,
            avgExperience: 15,
            specialization: ['BFSI', 'Energy', 'Mid-Cap'],
        },
        avgIssueSize: 2200,
    },
    {
        id: 'jm',
        name: 'JM Financial',
        scores: { scaleTD: 0.65, scale2Y: 0.60, reputation: 0.60, culture: 0.65 },
        industryStats: {
            BFSI: { total: 0.6, avgSize: 0.5 },
            Startup: { total: 1.0, avgSize: 0.4 },
            Healthcare: { total: 1.2, avgSize: 0.6 },
            Consumer: { total: 1.0, avgSize: 0.5 },
            Energy: { total: 0.8, avgSize: 0.9 },
        },
        teamStats: {
            headcount: 70,
            seniorBankers: 9,
            avgExperience: 20, // Old school veterans
            specialization: ['Real Estate', 'BFSI', 'Industrials'],
        },
        avgIssueSize: 1800,
    },
    {
        id: 'axis',
        name: 'Axis Capital',
        scores: { scaleTD: 0.75, scale2Y: 0.80, reputation: 0.75, culture: 0.60 },
        industryStats: {
            BFSI: { total: 1.8, avgSize: 0.8 },
            Startup: { total: 0.9, avgSize: 0.6 },
            Healthcare: { total: 1.0, avgSize: 0.7 },
            Consumer: { total: 1.2, avgSize: 0.8 },
            Energy: { total: 1.0, avgSize: 1.0 },
        },
        teamStats: {
            headcount: 55,
            seniorBankers: 8,
            avgExperience: 18,
            specialization: ['BFSI', 'Mid-Cap Consumer'],
        },
        avgIssueSize: 2400,
    },
];
