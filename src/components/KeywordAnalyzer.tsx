'use client';

import { useState } from 'react';
import { Search, Trophy, Users, Eye, TrendingUp, Download } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface AnalyzedVideo {
    id: string;
    title: string;
    thumbnail: string;
    channelTitle: string;
    channelId: string;
    publishedAt: string;
    viewCount: number;
    subscriberCount: number;
    tags: string[];
}

interface AnalysisMetrics {
    avgViews: number;
    avgSubs: number;
    opportunityScore: number;
}

interface TagData {
    tag: string;
    count: number;
}

export default function KeywordAnalyzer() {
    const [keyword, setKeyword] = useState('');
    const [language, setLanguage] = useState<'ko' | 'en'>('ko');
    const [loading, setLoading] = useState(false);
    const [data, setData] = useState<{
        metrics: AnalysisMetrics;
        tags: TagData[];
        videos: AnalyzedVideo[];
        aiAnalysis?: string;
    } | null>(null);

    const handleSearch = async () => {
        if (!keyword.trim()) return;
        setLoading(true);
        setData(null);
        try {
            const res = await fetch(`/api/keyword-analysis?keyword=${encodeURIComponent(keyword)}&lang=${language}`);
            const result = await res.json();
            if (result.error) {
                alert(result.error);
            } else {
                setData(result);
            }
        } catch (err) {
            console.error(err);
            alert('Analysis failed');
        } finally {
            setLoading(false);
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    };

    const getOpportunityLabel = (score: number) => {
        if (score >= 1) return { text: 'Great Opportunity', color: '#4caf50' }; // Green
        if (score >= 0.5) return { text: 'Good', color: '#ff9800' }; // Orange
        return { text: 'High Competition', color: '#f44336' }; // Red
    };

    const downloadCSV = () => {
        if (!data) return;
        const headers = ['Video Title', 'Channel', 'Views', 'Subscribers', 'Published', 'Tags'];
        const rows = data.videos.map(v => [
            v.title.replace(/,/g, ''), // remove commas to prevent csv break
            v.channelTitle.replace(/,/g, ''),
            v.viewCount,
            v.subscriberCount,
            new Date(v.publishedAt).toLocaleDateString(),
            v.tags.join('; ')
        ]);
        
        const csvContent = "data:text/csv;charset=utf-8," 
            + headers.join(",") + "\n" 
            + rows.map(e => e.join(",")).join("\n");
            
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", `${keyword}_analysis.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div>
            {/* Search Section */}
            <div className="card" style={{ marginBottom: '30px', display: 'flex', gap: '10px' }}>
                <div style={{ position: 'relative', flex: 1 }}>
                    <Search style={{ position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)', color: '#888' }} />
                    <input 
                        type="text" 
                        placeholder="Enter keyword to analyze (e.g., 'React Tutorial')" 
                        value={keyword}
                        onChange={(e) => setKeyword(e.target.value)}
                        onKeyDown={handleKeyDown}
                        style={{ width: '100%', paddingLeft: '45px', fontSize: '16px' }}
                    />
                </div>
                
                <button 
                    className="btn btn-primary" 
                    onClick={handleSearch}
                    disabled={loading}
                    style={{ minWidth: '120px' }}
                >
                    {loading ? 'Analyzing...' : 'Analyze'}
                </button>
            </div>

            {data && (
                <>
                    {/* Summary Cards */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px', marginBottom: '30px' }}>
                        {/* Average Views */}
                        <div className="card" style={{ background: '#1e293b', border: '1px solid #334155' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px', color: '#94a3b8' }}>
                                <Eye size={20} />
                                <span>Avg Views (Top 30)</span>
                            </div>
                            <div style={{ fontSize: '32px', fontWeight: 'bold', color: 'white' }}>
                                {Math.floor(data.metrics.avgViews).toLocaleString()}
                            </div>
                            <div style={{ fontSize: '13px', color: '#64748b' }}>Demand Indicator</div>
                        </div>

                        {/* Opportunity Score */}
                        <div className="card" style={{ background: '#1e293b', border: '1px solid #334155', position: 'relative' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px', color: '#94a3b8' }}>
                                <Trophy size={20} />
                                <span>Opportunity Score</span>
                            </div>
                            <div style={{ fontSize: '32px', fontWeight: 'bold', color: getOpportunityLabel(data.metrics.opportunityScore).color }}>
                                {data.metrics.opportunityScore.toFixed(2)}
                            </div>
                            <div style={{ fontSize: '14px', fontWeight: '500', color: getOpportunityLabel(data.metrics.opportunityScore).color }}>
                                {getOpportunityLabel(data.metrics.opportunityScore).text}
                            </div>
                            <div style={{ fontSize: '13px', color: '#64748b', marginTop: '5px' }}>Views vs Subscribers Ratio</div>
                            
                        </div>

                         {/* Avg Subscribers */}
                         <div className="card" style={{ background: '#1e293b', border: '1px solid #334155' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px', color: '#94a3b8' }}>
                                <Users size={20} />
                                <span>Avg Competitor Subs</span>
                            </div>
                            <div style={{ fontSize: '32px', fontWeight: 'bold', color: 'white' }}>
                                {Math.floor(data.metrics.avgSubs).toLocaleString()}
                            </div>
                            <div style={{ fontSize: '13px', color: '#64748b' }}>Access Barrier</div>
                        </div>
                    </div>

                    {/* AI & Tags Row */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '20px', marginBottom: '30px' }}>
                         {/* AI Result */}
                        <div className="card" style={{ background: '#1e293b', border: '1px solid #334155' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '15px' }}>
                                <div style={{ color: '#a855f7' }}><TrendingUp size={20} /></div>
                                <h3 style={{ fontSize: '18px', margin: 0 }}>AI Strategy Analysis</h3>
                            </div>
                            
                            {data.aiAnalysis ? (
                                <div className="markdown-content" style={{ fontSize: '14px', lineHeight: '1.6', color: '#e2e8f0', maxHeight: '400px', overflowY: 'auto' }}>
                                     <ReactMarkdown remarkPlugins={[remarkGfm]}>{data.aiAnalysis}</ReactMarkdown>
                                </div>
                            ) : (
                                <p style={{ color: '#64748b', fontStyle: 'italic' }}>
                                    AI analysis requires a Gemini API Key in configuration.
                                </p>
                            )}
                        </div>

                        {/* Top Tags */}
                        <div className="card" style={{ background: '#1e293b', border: '1px solid #334155' }}>
                            <h3 style={{ fontSize: '18px', margin: '0 0 15px 0' }}>🔥 Top Related Tags</h3>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                                {data.tags.map((tag, i) => (
                                    <span key={i} style={{
                                        background: '#334155',
                                        color: '#e2e8f0',
                                        padding: '5px 12px',
                                        borderRadius: '20px',
                                        fontSize: '13px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '5px'
                                    }}>
                                        {tag.tag}
                                        <span style={{ opacity: 0.6, fontSize: '11px' }}>({tag.count})</span>
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Table Section */}
                    <div className="card" style={{ padding: '0', overflow: 'hidden', background: '#1e293b', border: '1px solid #334155' }}>
                         <div style={{ padding: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #334155' }}>
                            <h3 style={{ fontSize: '18px', margin: 0 }}>Top 30 Videos Data</h3>
                            <button className="btn" onClick={downloadCSV} style={{ fontSize: '13px', gap: '5px', padding: '5px 10px' }}>
                                <Download size={14} /> CSV Download
                            </button>
                         </div>
                         <div style={{ overflowX: 'auto' }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px', color: '#e2e8f0' }}>
                                <thead>
                                    <tr style={{ background: '#0f172a', textAlign: 'left' }}>
                                        <th style={{ padding: '15px', color: '#94a3b8', fontWeight: '500' }}>Video</th>
                                        <th style={{ padding: '15px', color: '#94a3b8', fontWeight: '500' }}>Views</th>
                                        <th style={{ padding: '15px', color: '#94a3b8', fontWeight: '500' }}>Subs</th>
                                        <th style={{ padding: '15px', color: '#94a3b8', fontWeight: '500' }}>Published</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {data.videos.map((video) => (
                                        <tr key={video.id} style={{ borderBottom: '1px solid #334155' }}>
                                            <td style={{ padding: '15px' }}>
                                                <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
                                                    <img 
                                                        src={video.thumbnail} 
                                                        alt={video.title} 
                                                        style={{ width: '100px', borderRadius: '4px', objectFit: 'cover' }} 
                                                    />
                                                    <div>
                                                        <div style={{ fontWeight: '500', marginBottom: '5px', maxWidth: '300px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                                            {video.title}
                                                        </div>
                                                        <div style={{ fontSize: '12px', color: '#94a3b8' }}>{video.channelTitle}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td style={{ padding: '15px', fontWeight: '500' }}>{video.viewCount.toLocaleString()}</td>
                                            <td style={{ padding: '15px' }}>{video.subscriberCount.toLocaleString()}</td>
                                            <td style={{ padding: '15px', color: '#94a3b8' }}>{new Date(video.publishedAt).toLocaleDateString()}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                         </div>
                    </div>
                </>
            )}
        </div>
    );
}
