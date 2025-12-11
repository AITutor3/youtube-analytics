'use client';

import { useState, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface Channel {
    id: string;
    title: string;
}

interface Group {
    id: string;
    name: string;
    channels: Channel[];
}

interface Video {
    id: string;
    snippet: {
        title: string;
        thumbnails: { medium: { url: string } };
    };
    statistics: {
        viewCount: string;
    };
    ui?: {
        isHot: boolean;
    };
}

interface AnalysisResult {
    averageViews: number;
    videos: Video[];
    analysis: string;
}

export default function ChannelAnalyzer() {
    const [groups, setGroups] = useState<Group[]>([]);
    const [selectedGroupId, setSelectedGroupId] = useState('');
    const [selectedChannelId, setSelectedChannelId] = useState('');

    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState<AnalysisResult | null>(null);

    useEffect(() => {
        fetch('/api/groups').then(res => res.json()).then(data => setGroups(data)).catch(console.error);
    }, []);

    const selectedGroup = groups.find(g => g.id === selectedGroupId);

    const handleAnalyze = async () => {
        if (!selectedChannelId) return;
        setLoading(true);
        setResult(null);
        try {
            const res = await fetch('/api/analyze', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ channelId: selectedChannelId }),
            });
            const data = await res.json();
            setResult(data);
        } catch (err) {
            alert('Analysis failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <div className="card" style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
                <div style={{ flex: 1, minWidth: '200px' }}>
                    <label style={{ display: 'block', marginBottom: '5px', color: '#888' }}>Select Group</label>
                    <select value={selectedGroupId} onChange={(e) => {
                        setSelectedGroupId(e.target.value);
                        setSelectedChannelId('');
                    }}>
                        <option value="">-- Choose Group --</option>
                        {groups.map(g => <option key={g.id} value={g.id}>{g.name}</option>)}
                    </select>
                </div>

                <div style={{ flex: 1, minWidth: '200px' }}>
                    <label style={{ display: 'block', marginBottom: '5px', color: '#888' }}>Select Channel</label>
                    <select value={selectedChannelId} onChange={(e) => setSelectedChannelId(e.target.value)} disabled={!selectedGroupId}>
                        <option value="">-- Choose Channel --</option>
                        {selectedGroup?.channels.map(c => <option key={c.id} value={c.id}>{c.title}</option>)}
                    </select>
                </div>

                <div style={{ display: 'flex', alignItems: 'flex-end' }}>
                    <button className="btn btn-danger" onClick={handleAnalyze} disabled={!selectedChannelId || loading}>
                        {loading ? 'Analyzing...' : 'Analyze Channel'}
                    </button>
                </div>
            </div>

            {result && (
                <div className="card">
                    <h3 style={{ marginBottom: '20px' }}>Analysis Result</h3>
                    <div style={{ marginBottom: '20px', padding: '15px', background: 'var(--background)', borderRadius: '8px' }}>
                        <div style={{ color: '#aaa' }}>Average Views (Last 10 videos)</div>
                        <div style={{ fontSize: '24px', fontWeight: 'bold' }}>{Math.floor(result.averageViews).toLocaleString()}</div>
                    </div>

                    <h4 style={{ marginBottom: '10px' }}>Recent Videos Analysis (Last 10)</h4>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '15px', marginBottom: '30px' }}>
                        {result.videos.map(video => (
                            <div key={video.id} style={{
                                background: 'var(--background)',
                                borderRadius: '8px',
                                overflow: 'hidden',
                                border: video.ui?.isHot ? '2px solid #ff4444' : '1px solid transparent',
                                position: 'relative'
                            }}>
                                {video.ui?.isHot && (
                                    <div style={{
                                        position: 'absolute',
                                        top: '10px',
                                        right: '10px',
                                        background: '#ff4444',
                                        color: 'white',
                                        padding: '2px 8px',
                                        borderRadius: '4px',
                                        fontSize: '12px',
                                        fontWeight: 'bold',
                                        zIndex: 1
                                    }}>
                                        HOT
                                    </div>
                                )}
                                <img src={video.snippet.thumbnails.medium.url} style={{ width: '100%', height: '140px', objectFit: 'cover' }} />
                                <div style={{ padding: '10px' }}>
                                    <div style={{ fontWeight: '500', fontSize: '14px', marginBottom: '5px' }}>{video.snippet.title}</div>
                                    <div style={{ color: 'var(--primary)', fontSize: '13px' }}>{Number(video.statistics.viewCount).toLocaleString()} views</div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <h4 style={{ marginBottom: '10px' }}>Gemini Analysis</h4>
                    <div className="markdown-content" style={{ background: 'var(--surface-hover)', padding: '20px', borderRadius: '8px', lineHeight: '1.6' }}>
                        <ReactMarkdown remarkPlugins={[remarkGfm]}>{result.analysis}</ReactMarkdown>
                    </div>
                </div>
            )}
        </div>
    );
}
