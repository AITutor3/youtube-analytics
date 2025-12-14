
import { NextRequest, NextResponse } from 'next/server';
import { google } from 'googleapis';
import { generateKeywordAdvice } from '@/lib/gemini';

const youtube = google.youtube('v3');

// Helper to chunk array
const chunk = (arr: any[], size: number) =>
  Array.from({ length: Math.ceil(arr.length / size) }, (v, i) =>
    arr.slice(i * size, i * size + size)
  );

export async function GET(request: NextRequest) {
    const { searchParams } = new URL(request.url);
    const keyword = searchParams.get('keyword');
    const lang = searchParams.get('lang') || 'ko'; // Default to Korean
    const apiKey = process.env.NEXT_PUBLIC_YOUTUBE_API_KEY;

    if (!keyword) {
        return NextResponse.json({ error: 'Keyword is required' }, { status: 400 });
    }

    if (!apiKey) {
         return NextResponse.json({ error: 'API Key is missing' }, { status: 500 });
    }

    try {
        // 1. Search Videos
        const searchRes = await youtube.search.list({
            key: apiKey,
            part: ['id'],
            q: keyword,
            type: ['video'],
            maxResults: 30, // Requesting 30
            order: 'relevance' // or viewCount?
        });

        const videoIds = searchRes.data.items?.map(item => item.id?.videoId).filter(Boolean) as string[] || [];
        
        if (videoIds.length === 0) {
            return NextResponse.json({ videos: [], metrics: null, tags: [] });
        }

        // 2. Get Video Details (including channelId, tags)
        const videosRes = await youtube.videos.list({
            key: apiKey,
            part: ['snippet', 'statistics'],
            id: videoIds
        });

        const videos = videosRes.data.items || [];
        const channelIds = Array.from(new Set(videos.map(v => v.snippet?.channelId).filter(Boolean) as string[]));

        // 3. Get Channel Details (Subscribers)
        let channelsMap: Record<string, number> = {};
        
        const channelChunks = chunk(channelIds, 50);
        for (const chunkIds of channelChunks) {
             const channelsRes = await youtube.channels.list({
                key: apiKey,
                part: ['statistics'],
                id: chunkIds
            });
            channelsRes.data.items?.forEach(ch => {
                if (ch.id) {
                    const subCount = ch.statistics?.hiddenSubscriberCount ? 0 : Number(ch.statistics?.subscriberCount || 0);
                    channelsMap[ch.id] = subCount;
                }
            });
        }
        
        // 4. Merge Data & Process
        let totalViews = 0;
        let totalSubs = 0;
        let tagCounts: Record<string, number> = {};
        let processedVideos = [];

        for (const video of videos) {
            const views = Number(video.statistics?.viewCount || 0);
            const channelId = video.snippet?.channelId || '';
            const subs = channelsMap[channelId] || 0;
            const tags = video.snippet?.tags || [];

            totalViews += views;
            totalSubs += subs;

            tags.forEach(tag => {
                const lowerTag = tag.toLowerCase();
                tagCounts[lowerTag] = (tagCounts[lowerTag] || 0) + 1;
            });

            processedVideos.push({
                id: video.id,
                title: video.snippet?.title,
                thumbnail: video.snippet?.thumbnails?.medium?.url,
                channelTitle: video.snippet?.channelTitle,
                channelId: channelId,
                publishedAt: video.snippet?.publishedAt,
                viewCount: views,
                subscriberCount: subs,
                tags: tags
            });
        }

        const count = processedVideos.length;
        const avgViews = count > 0 ? totalViews / count : 0;
        const avgSubs = count > 0 ? totalSubs / count : 0;
        
        let opportunityScore = 0;
        if (avgSubs > 0) {
            opportunityScore = avgViews / avgSubs;
        } else if (avgViews > 0) {
            opportunityScore = 999;
        }

        // Top 10 Tags
        const sortedTags = Object.entries(tagCounts)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 10)
            .map(([tag, count]) => ({ tag, count }));

        // 5. Generate AI Advice
        let aiAnalysis = '';
        if (process.env.GEMINI_API_KEY) {
            aiAnalysis = await generateKeywordAdvice({
                keyword,
                avgViews,
                avgSubs,
                opportunityScore,
                topTags: sortedTags
            }, lang as 'ko' | 'en');
        }

        return NextResponse.json({
            metrics: {
                avgViews,
                avgSubs,
                opportunityScore
            },
            tags: sortedTags,
            videos: processedVideos,
            aiAnalysis
        });

    } catch (error) {
        console.error('Keyword analysis failed:', error);
        return NextResponse.json({ error: 'Analysis failed' }, { status: 500 });
    }
}
