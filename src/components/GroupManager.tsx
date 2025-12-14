// @ts-nocheck
'use client';

import { useState, useEffect } from 'react';
import { useLanguage } from '@/context/LanguageContext';

interface Channel {
    id: string;
    title: string;
    handle?: string;
    subscriberCount?: string;
    thumbnailUrl?: string;
}

interface Group {
    id: string;
    name: string;
    channels: Channel[];
}

export default function GroupManager() {
    const { t } = useLanguage();
    const [groups, setGroups] = useState<Group[]>([]);
    const [newGroupName, setNewGroupName] = useState('');
    const [loading, setLoading] = useState(false);

    // For adding channels
    const [activeGroupId, setActiveGroupId] = useState<string | null>(null);
    const [newChannelHandle, setNewChannelHandle] = useState('');

    // For editing groups
    const [editingGroupId, setEditingGroupId] = useState<string | null>(null);
    const [editingName, setEditingName] = useState('');

    const fetchGroups = async () => {
        try {
            const res = await fetch('/api/groups');
            const data = await res.json();
            setGroups(data);
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        fetchGroups();
    }, []);

    const createGroup = async () => {
        if (!newGroupName.trim()) return;
        setLoading(true);
        try {
            await fetch('/api/groups', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name: newGroupName }),
            });
            setNewGroupName('');
            fetchGroups();
        } catch (err) {
            alert('Failed to create group');
        } finally {
            setLoading(false);
        }
    };

    const deleteGroup = async (id: string) => {
        if (!confirm('Are you sure you want to delete this group?')) return;
        setLoading(true);
        try {
            await fetch(`/api/groups?id=${id}`, { method: 'DELETE' });
            fetchGroups();
        } catch (err) {
            alert('Failed to delete group');
        } finally {
            setLoading(false);
        }
    };

    const startEditing = (group: Group) => {
        setEditingGroupId(group.id);
        setEditingName(group.name);
    };

    const saveGroupName = async (id: string) => {
        if (!editingName.trim()) return;
        setLoading(true);
        try {
            await fetch('/api/groups', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id, name: editingName }),
            });
            setEditingGroupId(null);
            fetchGroups();
        } catch (err) {
            alert('Failed to update group');
        } finally {
            setLoading(false);
        }
    };

    const addChannel = async (groupId: string) => {
        if (!newChannelHandle.trim()) return;
        setLoading(true);
        try {
            const res = await fetch('/api/groups/add-channel', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ groupId, handle: newChannelHandle }),
            });
            if (!res.ok) {
                const err = await res.json();
                alert(err.error || 'Failed to add channel');
            } else {
                setNewChannelHandle('');
                fetchGroups();
            }
        } catch (err) {
            alert('Failed to add channel');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            {/* Create Group Section */}
            <div className="card" style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                <input
                    type="text"
                    placeholder={t('groups.newGroupName')}
                    value={newGroupName}
                    onChange={(e) => setNewGroupName(e.target.value)}
                    style={{ maxWidth: '300px' }}
                />
                <button className="btn btn-primary" onClick={createGroup} disabled={loading}>
                    + {t('groups.createBtn')}
                </button>
            </div>

            {groups.length === 0 && <p style={{ color: '#888' }}>No groups found. Create one to get started.</p>}

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {groups.map((group) => (
                    <div key={group.id} className="card">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                            {editingGroupId === group.id ? (
                                <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                                    <input
                                        type="text"
                                        value={editingName}
                                        onChange={(e) => setEditingName(e.target.value)}
                                    />
                                    <button className="btn btn-primary" onClick={() => saveGroupName(group.id)}>Save</button>
                                    <button className="btn" onClick={() => setEditingGroupId(null)}>Cancel</button>
                                </div>
                            ) : (
                                <h3 style={{ fontSize: '18px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    {group.name} 
                                    <span style={{ color: '#666', fontSize: '14px', fontWeight: 'normal' }}>({group.channels.length} channels)</span>
                                </h3>
                            )}
                            
                            <div style={{ display: 'flex', gap: '5px' }}>
                                <button className="btn" style={{ fontSize: '12px', padding: '5px 10px' }} onClick={() => startEditing(group)}>Edit</button>
                                <button className="btn btn-danger" style={{ fontSize: '12px', padding: '5px 10px' }} onClick={() => deleteGroup(group.id)}>Delete</button>
                            </div>
                        </div>

                        <div style={{ marginBottom: '15px', display: 'flex', gap: '10px' }}>
                            <input
                                type="text"
                                placeholder={t('groups.channelHandle')}
                                value={activeGroupId === group.id ? newChannelHandle : ''}
                                onChange={(e) => {
                                    setActiveGroupId(group.id);
                                    setNewChannelHandle(e.target.value);
                                }}
                                style={{ maxWidth: '400px' }}
                            />
                            <button className="btn btn-primary" onClick={() => addChannel(group.id)} disabled={loading}>
                                {t('groups.addBtn')}
                            </button>
                        </div>

                        {group.channels.length > 0 ? (
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '15px' }}>
                                {group.channels.map(channel => (
                                    <div key={channel.id} style={{ background: 'var(--background)', padding: '10px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                        <img src={channel.thumbnailUrl} alt={channel.title} style={{ width: '40px', height: '40px', borderRadius: '50%' }} />
                                        <div style={{ overflow: 'hidden' }}>
                                            <div style={{ fontWeight: '500', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{channel.title}</div>
                                            <div style={{ fontSize: '12px', color: '#888' }}>{channel.subscriberCount ? Number(channel.subscriberCount).toLocaleString() : '?'} subs</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p style={{ fontSize: '14px', color: '#666' }}>No channels in this group yet.</p>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}

