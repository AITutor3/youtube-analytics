import { NextRequest, NextResponse } from 'next/server';
import { getHotIssues } from '@/lib/youtube';

export async function GET(request: NextRequest) {
    const searchParams = request.nextUrl.searchParams;
    const category = searchParams.get('category') || '0';
    const country = searchParams.get('country') || 'US';

    try {
        const videos = await getHotIssues(category, country);
        return NextResponse.json({ videos });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch hot issues' }, { status: 500 });
    }
}
