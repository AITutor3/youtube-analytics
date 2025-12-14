'use client';

import Link from 'next/link';
import { Flame, Users, BarChart2, Search, ArrowRight } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function Home() {
  const { t } = useLanguage();

  const features = [
    {
      title: '🔥 ' + t('home.hotIssues'),
      description: t('home.hotIssues.desc'),
      details: [
        t('home.hotIssues.detail1'),
        t('home.hotIssues.detail2'),
        'Direct links to watch trending videos'
      ],
      link: '/hot-issues',
      icon: Flame,
      color: '#ff4d4d' 
    },
    {
      title: '👥 ' + t('home.groups'),
      description: t('home.groups.desc'),
      details: [
        t('home.groups.detail1'),
        t('home.groups.detail2'),
        'Edit and delete groups freely'
      ],
      link: '/groups',
      icon: Users,
      color: '#4caf50'
    },
    {
      title: '📊 ' + t('home.aiAnalysis'),
      description: t('home.aiAnalysis.desc'),
      details: [
         t('home.aiAnalysis.detail1'),
         'Identify "HOT" videos',
         t('home.aiAnalysis.detail2')
      ],
      link: '/analyze',
      icon: BarChart2,
      color: '#2196f3'
    },
    {
      title: '🔑 ' + t('home.keywords'),
      description: t('home.keywords.desc'),
      details: [
        t('home.keywords.detail1'),
        t('home.keywords.detail2'),
        'Download search results as CSV',
        'Gemini AI SEO Strategy'
      ],
      link: '/keywords',
      icon: Search,
      color: '#a855f7'
    }
  ];

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', paddingBottom: '40px' }}>
      {/* Hero Section */}
      <div style={{ textAlign: 'center', marginBottom: '60px', paddingTop: '40px' }}>
        <h1 style={{ fontSize: '3.5rem', fontWeight: '800', marginBottom: '20px', background: 'linear-gradient(to right, #fff, #94a3b8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          {t('home.welcome')}
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.25rem', maxWidth: '700px', margin: '0 auto', lineHeight: '1.6' }}>
            {t('home.subtitle')}
        </p>
      </div>

      {/* Feature Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '30px' }}>
        {features.map((feature, idx) => {
          const Icon = feature.icon;
          return (
            <Link href={feature.link} key={idx} style={{ textDecoration: 'none' }}>
              <div 
                className="card feature-card" 
                style={{ 
                    height: '100%', 
                    transition: 'transform 0.2s, border-color 0.2s',
                    border: '1px solid #334155',
                    background: '#1e293b',
                    padding: '30px',
                    display: 'flex',
                    flexDirection: 'column'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '20px' }}>
                    <div style={{ 
                        padding: '12px', 
                        borderRadius: '12px', 
                        background: `rgba(${parseInt(feature.color.slice(1,3), 16)}, ${parseInt(feature.color.slice(3,5), 16)}, ${parseInt(feature.color.slice(5,7), 16)}, 0.1)`,
                        color: feature.color
                    }}>
                        <Icon size={32} />
                    </div>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', margin: 0, color: 'white' }}>
                        {feature.title}
                    </h2>
                </div>
                
                <p style={{ color: '#94a3b8', lineHeight: '1.6', marginBottom: '20px', flex: 1 }}>
                    {feature.description}
                </p>

                <ul style={{ 
                    listStyle: 'none', 
                    padding: 0, 
                    margin: '0 0 25px 0', 
                    display: 'flex', 
                    flexDirection: 'column', 
                    gap: '10px' 
                }}>
                    {feature.details.map((detail, i) => (
                        <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', color: '#cbd5e1', fontSize: '0.95rem' }}>
                            <span style={{ color: feature.color, marginTop: '5px' }}>•</span>
                            <span dangerouslySetInnerHTML={{ __html: detail.replace(/\*\*(.*?)\*\*/g, '<strong style="color: white">$1</strong>') }} />
                        </li>
                    ))}
                </ul>

                <div style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '5px', 
                    color: feature.color, 
                    fontWeight: '600', 
                    marginTop: 'auto' 
                }}>
                    {t('home.explore')} <ArrowRight size={16} />
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
