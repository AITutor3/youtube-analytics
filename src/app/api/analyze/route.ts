import { NextRequest, NextResponse } from 'next/server';
import { getChannelVideos } from '@/lib/youtube';
import { analyzePopularity } from '@/lib/gemini';

export async function POST(request: NextRequest) {
    try {
        const { channelId, language = 'ko' } = await request.json();
        if (!channelId) {
            return NextResponse.json({ error: 'Channel ID is required' }, { status: 400 });
        }

        // 1. Get last 10 videos
        const videos = await getChannelVideos(channelId, 10);
        if (!videos || videos.length === 0) {
            return NextResponse.json({ message: 'No videos found', averageViews: 0, highPerformingVideos: [], analysis: '' });
        }

        // 2. Calculate Average View Count
        const viewCounts = videos.map(v => parseInt(v.statistics?.viewCount || '0', 10));
        const totalViews = viewCounts.reduce((a, b) => a + b, 0);
        const averageViews = totalViews / viewCounts.length;

        // 3. Filter high performing videos & mark them
        const processedVideos = videos.map(v => {
            const views = parseInt(v.statistics?.viewCount || '0', 10);
            return {
                ...v,
                ui: {
                    isHot: views > averageViews
                }
            };
        });

        const highPerformingVideos = processedVideos.filter(v => v.ui.isHot);

        // 4. Analyze
        let analysis = '';
        if (highPerformingVideos.length > 0) {
            analysis = await analyzePopularity(highPerformingVideos, averageViews, language);
        } else {
            analysis = "No videos in the last 10 exceeded the average view count.";
        }

        return NextResponse.json({
            averageViews,
            totalVideosAnalyzed: videos.length,
            videos: processedVideos, // Return all 10 videos
            analysis
        });

    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: 'Failed to analyze channel' }, { status: 500 });
    }
}
