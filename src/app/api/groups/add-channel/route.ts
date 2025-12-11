import { NextRequest, NextResponse } from 'next/server';
import { addChannelToGroup } from '@/lib/data';
import { getChannelDetails } from '@/lib/youtube';

export async function POST(request: NextRequest) {
    try {
        const { groupId, handle } = await request.json();
        if (!groupId || !handle) {
            return NextResponse.json({ error: 'GroupId and Handle are required' }, { status: 400 });
        }

        // 1. Fetch channel details from YouTube
        const channelDetails = await getChannelDetails(handle);
        if (!channelDetails) {
            return NextResponse.json({ error: 'Channel not found on YouTube' }, { status: 404 });
        }

        const channelData = {
            id: channelDetails.id!,
            title: channelDetails.snippet?.title || 'Unknown',
            handle: channelDetails.snippet?.customUrl || handle,
            subscriberCount: channelDetails.statistics?.subscriberCount,
            videoCount: channelDetails.statistics?.videoCount,
            thumbnailUrl: channelDetails.snippet?.thumbnails?.default?.url
        };

        // 2. Add to group
        const updatedGroup = await addChannelToGroup(groupId, channelData);
        return NextResponse.json(updatedGroup);

    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: 'Failed to add channel' }, { status: 500 });
    }
}
