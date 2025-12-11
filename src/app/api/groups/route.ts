import { NextRequest, NextResponse } from 'next/server';
import { getData, addGroup } from '@/lib/data';

export async function GET() {
    const data = await getData();
    return NextResponse.json(data.groups);
}

export async function POST(request: NextRequest) {
    try {
        const { name } = await request.json();
        if (!name) {
            return NextResponse.json({ error: 'Name is required' }, { status: 400 });
        }
        const newGroup = await addGroup(name);
        return NextResponse.json(newGroup);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to create group' }, { status: 500 });
    }
}
