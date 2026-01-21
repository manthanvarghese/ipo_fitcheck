import { NextResponse } from 'next/server';
import { getRankedBanks } from '../../../services/rankingService';

export async function POST(request) {
  try {
    const body = await request.json();
    const { companyName, industry, issueSize, employees, region, customWeights } = body;

    // Use the new Weighted Scoring Service
    const rankedBanks = getRankedBanks({
      industry,
      issueSize,
      region,
      // We can pass employees if we add logic for it later
    }, customWeights);

    // Return top 5 for the UI
    return NextResponse.json({ rankings: rankedBanks.slice(0, 5) });
  } catch (error) {
    console.error('Ranking Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

