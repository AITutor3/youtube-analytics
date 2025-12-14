import { NextRequest, NextResponse } from 'next/server';
import { getData, addGroup, updateGroup, deleteGroup } from '@/lib/data';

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

export async function PUT(request: NextRequest) {
    try {
        const { id, name } = await request.json();
        if (!id || !name) {
            return NextResponse.json({ error: 'ID and Name are required' }, { status: 400 });
        }
        const updatedGroup = await updateGroup(id, name);
        return NextResponse.json(updatedGroup);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to update group' }, { status: 500 });
    }
}

export async function DELETE(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url);
        const id = searchParams.get('id');
        
        if (!id) {
             return NextResponse.json({ error: 'ID is required' }, { status: 400 });
        }
        
        await deleteGroup(id);
        return NextResponse.json({ success: true });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to delete group' }, { status: 500 });
    }
}
