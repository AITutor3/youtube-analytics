
'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'ko';

interface LanguageContextType {
    language: Language;
    setLanguage: (lang: Language) => void;
    t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
    en: {
        'nav.home': 'Home',
        'nav.hotIssues': 'Hot Issues',
        'nav.groups': 'Groups',
        'nav.analyzer': 'Analyzer',
        'nav.keywords': 'Keywords',
        'home.welcome': 'Welcome to YouTube Analyzer',
        'home.subtitle': 'Track hot trends, manage your favorite creators, and get AI-powered insights into why videos go viral.',
        'home.hotIssues': 'Hot Issues',
        'home.hotIssues.desc': 'Explore real-time trending videos across different countries and categories.',
        'home.hotIssues.detail1': 'Filter by Country (KR, US, JP, etc.)',
        'home.hotIssues.detail2': 'Filter by Category',
        'home.groups': 'Group Manager',
        'home.groups.desc': 'Organize your favorite YouTube channels into custom groups for easier tracking.',
        'home.groups.detail1': 'Create custom channel groups',
        'home.groups.detail2': 'Add channels simply by handle',
        'home.aiAnalysis': 'AI Channel Analysis',
        'home.aiAnalysis.desc': 'Deep dive into specific channels. AI analyzes view counts and identifies "Outlier" videos.',
        'home.aiAnalysis.detail1': 'Visualize view counts',
        'home.aiAnalysis.detail2': 'Gemini AI Strategy Advice',
        'home.keywords': 'Keyword Strategy',
        'home.keywords.desc': 'Find "Blue Ocean" opportunities. Analyze keywords for high demand and low competition.',
        'home.keywords.detail1': 'Calculate Opportunity Score',
        'home.keywords.detail2': 'Extract Top 10 Related Tags',
        'home.explore': 'Explore Feature',
        'search.placeholder': 'Enter keyword to analyze',
        'btn.analyze': 'Analyze',
        'btn.analyzing': 'Analyzing...',
        
        // Channel Analysis
        'analyze.title': 'Channel Analysis',
        'analyze.desc': 'Select a channel to analyze the secret behind its most popular recent videos.',
        'analyze.selectGroup': 'Select Group',
        'analyze.selectChannel': 'Select Channel',
        'analyze.chooseGroup': '-- Choose Group --',
        'analyze.chooseChannel': '-- Choose Channel --',
        'analyze.btn': 'Analyze Channel',
        'analyze.btnLoading': 'Analyzing...',
        'analyze.resultTitle': 'Analysis Result',
        'analyze.avgViews': 'Average Views (Last 10 videos)',
        'analyze.recentVideoAnalysis': 'Recent Videos Analysis (Last 10)',
        'analyze.geminiAnalysis': 'Gemini Analysis',
        'analyze.views': 'views',

        // Group Manager
        'groups.title': 'Manage Groups & Channels',
        'groups.newGroupName': 'New Group Name',
        'groups.createBtn': 'Create Group',
        'groups.creating': 'Creating...',
        'groups.addChannelTitle': 'Add Channel to Group',
        'groups.channelHandle': 'Channel Handle (@handle)',
        'groups.addBtn': 'Add',
        'groups.adding': 'Adding...',
        'groups.noChannels': 'No channels in this group',
        
        // Hot Issues
        'hotissues.title': 'Hot Issues',
        'hotissues.country': 'Country',
        'hotissues.category': 'Category',
        'country.kr': 'South Korea',
        'country.us': 'United States',
        'country.jp': 'Japan',
        'country.in': 'India',
        'country.gb': 'United Kingdom',
        'cat.all': 'All',
        'cat.music': 'Music',
        'cat.gaming': 'Gaming',
        'cat.sports': 'Sports',
        'cat.entertainment': 'Entertainment',
        'cat.news': 'News & Politics',
        'cat.howto': 'Howto & Style',
        'cat.tech': 'Science & Technology',
    },
    ko: {
        'nav.home': '홈',
        'nav.hotIssues': '인기 급상승',
        'nav.groups': '그룹 관리',
        'nav.analyzer': '채널 분석',
        'nav.keywords': '키워드 분석',
        'home.welcome': '유튜브 분석기에 오신 것을 환영합니다',
        'home.subtitle': '인기 트렌드를 추적하고, 관심 크리에이터를 관리하며, AI를 통해 바이럴 비결을 분석하세요.',
        'home.hotIssues': '인기 급상승 동영상',
        'home.hotIssues.desc': '국가별, 카테고리별 실시간 인기 동영상을 탐색합니다.',
        'home.hotIssues.detail1': '국가별 필터 (한국, 미국, 일본 등)',
        'home.hotIssues.detail2': '카테고리별 필터',
        'home.groups': '그룹 관리자',
        'home.groups.desc': '관심 채널을 그룹으로 묶어 효율적으로 관리하세요.',
        'home.groups.detail1': '커스텀 채널 그룹 생성',
        'home.groups.detail2': '핸들명으로 간편한 채널 추가',
        'home.aiAnalysis': 'AI 채널 분석',
        'home.aiAnalysis.desc': '채널을 심층 분석합니다. AI가 평균 대비 높은 조회수의 영상을 식별하고 분석합니다.',
        'home.aiAnalysis.detail1': '최근 영상 조회수 시각화',
        'home.aiAnalysis.detail2': 'Gemini AI 전략 조언',
        'home.keywords': '키워드 전략',
        'home.keywords.desc': '블루오션 기회를 찾으세요. 수요는 많지만 경쟁이 적은 키워드를 발굴합니다.',
        'home.keywords.detail1': '기회 점수 계산 (조회수/구독자)',
        'home.keywords.detail2': '상위 10개 연관 태그 추출',
        'home.explore': '기능 탐색하기',
        'search.placeholder': '분석할 키워드를 입력하세요',
        'btn.analyze': '분석하기',
        'btn.analyzing': '분석 중...',
        
        // Channel Analysis
        'analyze.title': '채널 분석',
        'analyze.desc': '채널을 선택하여 최근 인기 동영상의 비결을 분석하세요.',
        'analyze.selectGroup': '그룹 선택',
        'analyze.selectChannel': '채널 선택',
        'analyze.chooseGroup': '-- 그룹 선택 --',
        'analyze.chooseChannel': '-- 채널 선택 --',
        'analyze.btn': '채널 분석',
        'analyze.btnLoading': '분석 중...',
        'analyze.resultTitle': '분석 결과',
        'analyze.avgViews': '평균 조회수 (최근 10개)',
        'analyze.recentVideoAnalysis': '최근 영상 분석',
        'analyze.geminiAnalysis': 'Gemini AI 전략 분석',
        'analyze.views': '조회수',

        // Group Manager
        'groups.title': '그룹 및 채널 관리',
        'groups.newGroupName': '새 그룹 이름',
        'groups.createBtn': '그룹 만들기',
        'groups.creating': '생성 중...',
        'groups.addChannelTitle': '채널 추가하기',
        'groups.channelHandle': '채널 핸들 (@handle)',
        'groups.addBtn': '추가',
        'groups.adding': '추가 중...',
        'groups.noChannels': '이 그룹에 채널이 없습니다',

        // Hot Issues
        'hotissues.title': '인기 급상승 이슈',
        'hotissues.country': '국가',
        'hotissues.category': '카테고리',
        'country.kr': '대한민국',
        'country.us': '미국',
        'country.jp': '일본',
        'country.in': '인도',
        'country.gb': '영국',
        'cat.all': '전체',
        'cat.music': '음악',
        'cat.gaming': '게임',
        'cat.sports': '스포츠',
        'cat.entertainment': '엔터테인먼트',
        'cat.news': '뉴스/정치',
        'cat.howto': '노하우/스타일',
        'cat.tech': '과학/기술',
    }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
    const [language, setLanguage] = useState<Language>('ko'); // Default to Korean as per context

    const t = (key: string) => {
        return translations[language][key] || key;
    };

    return (
        <LanguageContext.Provider value={{ language, setLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const context = useContext(LanguageContext);
    if (!context) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
}
