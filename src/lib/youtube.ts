import { google } from 'googleapis';

const youtube = google.youtube('v3');

export const getHotIssues = async (category: string, regionCode: string) => {
    try {
        const response = await youtube.videos.list({
            key: process.env.NEXT_PUBLIC_YOUTUBE_API_KEY,
            part: ['snippet', 'statistics'],
            chart: 'mostPopular',
            regionCode: regionCode,
            videoCategoryId: category === '0' ? undefined : category, // 0 for all/default
            maxResults: 10,
        });
        return response.data.items;
    } catch (error) {
        console.error('Error fetching hot issues:', error);
        throw error;
    }
};

export const getChannelDetails = async (handle: string) => {
    // Basic implementation to find channel by handle
    try {
        const response = await youtube.channels.list({
            key: process.env.NEXT_PUBLIC_YOUTUBE_API_KEY,
            part: ['snippet', 'statistics'],
            forHandle: handle
        });
        return response.data.items?.[0];
    } catch (error) {
        console.error('Error fetching channel details:', error);
        throw error;
    }
}

export const getChannelVideos = async (channelId: string, maxResults: number = 5) => {
    try {
        const response = await youtube.search.list({
            key: process.env.NEXT_PUBLIC_YOUTUBE_API_KEY,
            part: ['snippet'],
            channelId: channelId,
            order: 'date',
            maxResults: maxResults,
            type: ['video']
        });

        const videoIds = response.data.items?.map(item => item.id?.videoId).filter(Boolean) as string[];

        if (videoIds.length === 0) return [];

        const videosResponse = await youtube.videos.list({
            key: process.env.NEXT_PUBLIC_YOUTUBE_API_KEY,
            part: ['snippet', 'statistics'],
            id: videoIds
        });

        return videosResponse.data.items;
    } catch (error) {
        console.error('Error fetching channel videos:', error);
        throw error;
    }
}
