// @ts-nocheck
'use client';

import { useState, useEffect } from 'react';
import { useLanguage } from '@/context/LanguageContext';

export default function HotIssueFinder() {
    const { t } = useLanguage();
    const [category, setCategory] = useState('0');
    const [country, setCountry] = useState('KR'); // Default to KR based on context
    const [videos, setVideos] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);

    const CATEGORIES = {
        '0': t('cat.all'),
        '10': t('cat.music'),
        '20': t('cat.gaming'),
        '24': t('cat.entertainment'),
        '17': t('cat.sports'),
        '25': t('cat.news'),
        '28': t('cat.tech')
    };
    
    const COUNTRIES = {
        'US': t('country.us'),
        'KR': t('country.kr'),
        'JP': t('country.jp'),
        'GB': t('country.gb'),
        'IN': t('country.in')
    };

    const fetchVideos = async () => {
        setLoading(true);
        try {
            const res = await fetch(`/api/hot-issues?category=${category}&country=${country}`);
            const data = await res.json();
            if (data.videos) {
                setVideos(data.videos);
            }
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchVideos();
    }, [category, country]);

    return (
        <div>
            <div className="card" style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                <div>
                    <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', color: '#888' }}>{t('hotissues.country')}</label>
                    <select value={country} onChange={(e) => setCountry(e.target.value)}>
                        {Object.entries(COUNTRIES).map(([code, name]) => (
                            <option key={code} value={code}>{name}</option>
                        ))}
                    </select>
                </div>
                <div>
                    <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', color: '#888' }}>{t('hotissues.category')}</label>
                    <select value={category} onChange={(e) => setCategory(e.target.value)}>
                        {Object.entries(CATEGORIES).map(([id, name]) => (
                            <option key={id} value={id}>{name}</option>
                        ))}
                    </select>
                </div>
            </div>

            {loading ? (
                <div style={{ textAlign: 'center', padding: '40px' }}>Loading...</div>
            ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
                    {videos.map((video) => (
                        <div key={video.id} className="card" style={{ padding: '0', overflow: 'hidden' }}>
                            <img
                                src={video.snippet.thumbnails?.medium?.url}
                                alt={video.snippet.title}
                                style={{ width: '100%', height: '180px', objectFit: 'cover' }}
                            />
                            <div style={{ padding: '15px' }}>
                                <h3 style={{ fontSize: '16px', marginBottom: '5px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                    {video.snippet.title}
                                </h3>
                                <p style={{ color: '#888', fontSize: '14px' }}>{video.snippet.channelTitle}</p>
                                <div style={{ marginTop: '10px', fontSize: '12px', color: '#aaa' }}>
                                    {Number(video.statistics.viewCount).toLocaleString()} views • {new Date(video.snippet.publishedAt).toLocaleDateString()}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
