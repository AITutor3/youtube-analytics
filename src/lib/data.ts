import fs from 'fs/promises';
import path from 'path';

const DATA_FILE_PATH = path.join(process.cwd(), 'data', 'channels.json');

export interface Channel {
    id: string;
    title: string;
    handle?: string;
    subscriberCount?: string;
    videoCount?: string;
    thumbnailUrl?: string;
}

export interface Group {
    id: string;
    name: string;
    channels: Channel[];
}

export interface DataSchema {
    groups: Group[];
}

export const getData = async (): Promise<DataSchema> => {
    try {
        const data = await fs.readFile(DATA_FILE_PATH, 'utf-8');
        return JSON.parse(data);
    } catch (error) {
        // If file doesn't exist or error, return default
        return { groups: [] };
    }
};

export const saveData = async (data: DataSchema) => {
    await fs.writeFile(DATA_FILE_PATH, JSON.stringify(data, null, 2), 'utf-8');
};

export const addGroup = async (name: string) => {
    const data = await getData();
    const newGroup: Group = {
        id: Date.now().toString(), // Simple ID generation
        name,
        channels: []
    };
    data.groups.push(newGroup);
    await saveData(data);
    return newGroup;
};


export const addChannelToGroup = async (groupId: string, channel: Channel) => {
    const data = await getData();
    const groupIndex = data.groups.findIndex(g => g.id === groupId);
    if (groupIndex === -1) throw new Error('Group not found');

    // Check if channel already exists in group
    if (!data.groups[groupIndex].channels.some(c => c.id === channel.id)) {
        data.groups[groupIndex].channels.push(channel);
        await saveData(data);
    }
    return data.groups[groupIndex];
};

export const updateGroup = async (id: string, name: string) => {
    const data = await getData();
    const groupIndex = data.groups.findIndex(g => g.id === id);
    if (groupIndex === -1) throw new Error('Group not found');

    data.groups[groupIndex].name = name;
    await saveData(data);
    return data.groups[groupIndex];
};

export const deleteGroup = async (id: string) => {
    const data = await getData();
    const groupIndex = data.groups.findIndex(g => g.id === id);
    if (groupIndex === -1) throw new Error('Group not found');

    data.groups.splice(groupIndex, 1);
    await saveData(data);
    return { success: true };
};
