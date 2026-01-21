import { NextResponse } from 'next/server';
import { refreshIBData } from '../../../services/dataRefreshService';

export async function POST() {
    try {
        const result = await refreshIBData();
        return NextResponse.json(result);
    } catch (error) {
        console.error('Refresh Error:', error);
        return NextResponse.json({ error: 'Failed to refresh data' }, { status: 500 });
    }
}
