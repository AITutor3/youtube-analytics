'use client';

import Link from 'next/link';
import { Flame, Users, BarChart2, Home } from 'lucide-react';
import { usePathname } from 'next/navigation';
import clsx from 'clsx';

export default function Sidebar() {
    const pathname = usePathname();

    const navItems = [
        { name: 'Home', href: '/', icon: Home },
        { name: 'Hot Issues', href: '/hot-issues', icon: Flame },
        { name: 'Groups', href: '/groups', icon: Users },
        { name: 'Analyzer', href: '/analyze', icon: BarChart2 },
    ];

    return (
        <aside className="sidebar">
            <div style={{ marginBottom: '40px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ width: '30px', height: '30px', background: 'red', borderRadius: '8px' }}></div>
                <h1 style={{ fontSize: '20px', fontWeight: 'bold' }}>YT Analyzer</h1>
            </div>

            <nav style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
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
        </aside>
    );
}
