'use client';

import Link from 'next/link';
import { Flame, Users, BarChart2, Home, Search, Globe } from 'lucide-react';
import { usePathname } from 'next/navigation';
import clsx from 'clsx';
import { useLanguage } from '@/context/LanguageContext';

export default function Sidebar() {
    const pathname = usePathname();
    const { language, setLanguage, t } = useLanguage();

    const navItems = [
        { name: t('nav.home'), href: '/', icon: Home },
        { name: t('nav.hotIssues'), href: '/hot-issues', icon: Flame },
        { name: t('nav.groups'), href: '/groups', icon: Users },
        { name: t('nav.analyzer'), href: '/analyze', icon: BarChart2 },
        { name: t('nav.keywords'), href: '/keywords', icon: Search },
    ];

    const toggleLanguage = () => {
        setLanguage(language === 'ko' ? 'en' : 'ko');
    };

    return (
        <aside className="sidebar">
            <div style={{ marginBottom: '40px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ width: '30px', height: '30px', background: 'red', borderRadius: '8px' }}></div>
                <h1 style={{ fontSize: '20px', fontWeight: 'bold' }}>YT Analyzer</h1>
            </div>

            <nav style={{ display: 'flex', flexDirection: 'column', gap: '10px', flex: 1 }}>
                {navItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={clsx('btn', isActive ? 'btn-danger' : 'btn-ghost')}
                            style={{
                                justifyContent: 'flex-start',
                                background: isActive ? 'var(--primary)' : 'transparent',
                                color: isActive ? 'white' : 'var(--text-secondary)'
                            }}
                        >
                            <Icon size={20} />
                            {item.name}
                        </Link>
                    );
                })}
            </nav>

            <div style={{ marginTop: 'auto', paddingTop: '20px', borderTop: '1px solid var(--surface-hover)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
                <button 
                    onClick={() => setLanguage('ko')}
                    className="btn btn-ghost"
                    style={{ 
                        color: language === 'ko' ? 'white' : 'var(--text-secondary)',
                        fontWeight: language === 'ko' ? 'bold' : 'normal',
                        padding: '5px 10px'
                    }}
                >
                    한국어
                </button>
                <span style={{ color: '#334155' }}>|</span>
                <button 
                    onClick={() => setLanguage('en')}
                    className="btn btn-ghost"
                    style={{ 
                        color: language === 'en' ? 'white' : 'var(--text-secondary)',
                        fontWeight: language === 'en' ? 'bold' : 'normal',
                        padding: '5px 10px'
                    }}
                >
                    English
                </button>
            </div>
        </aside>
    );
}
