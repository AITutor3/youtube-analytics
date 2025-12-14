import { GoogleGenerativeAI } from '@google/generative-ai';

// Initialize Gemini
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

const MODEL_NAME = 'gemini-2.5-flash';

const model = genAI.getGenerativeModel({ model: MODEL_NAME });

export const analyzePopularity = async (videos: any[], averageViews: number, language: 'ko' | 'en' = 'ko') => {
    const videoSummaries = videos.map(v =>
        `- Title: ${v.snippet.title}, Views: ${v.statistics.viewCount} (Avg: ${Math.floor(averageViews)})`
    ).join('\n');
    console.log(videoSummaries);

    const isKorean = language === 'ko';

    const prompt = `
You are a top-tier YouTube Content Strategist.
Below is a list of videos from a channel that performed significantly better than the channel's average (${Math.floor(averageViews)} views).

**Input Data:**
${videoSummaries}

**Your Task:**
1. **Analyze Success Factors:** Identify the specific patterns (keywords, formats, emotional triggers, or thumbnail concepts) that drove high viewership for these videos compared to the average.
2. **Develop a Content Plan:** Based on your analysis, propose 3 new video ideas that are likely to succeed by replicating these winning factors.

**Output Format (in ${isKorean ? 'Korean' : 'English'}):**
Please provide the response in ${isKorean ? 'Korean' : 'English'}, structured as follows:

## 1. 📈 ${isKorean ? '성과 분석' : 'Success Analysis'}
* **${isKorean ? '공통된 성공 요인' : 'Common Success Factors'}:** (What connects these high-performing videos? e.g., curiosity gap, specific keyword, problem-solving)
* **${isKorean ? '시청자 니즈 파악' : 'Viewer Needs Analysis'}:** (What specific value or emotion were the viewers looking for?)

## 2. 🎬 ${isKorean ? '추천 영상 기획' : 'Proposed Content Plan'}
*Provide 3 specific video plans based on the analysis above.*

**Option 1:**
* **${isKorean ? '추천 제목' : 'Suggested Title'}:** (Give 3 click-worthy title options)
* **${isKorean ? '핵심 주제' : 'Core Topic'}:**
* **${isKorean ? '영상 구성안' : 'Structure'}:** (Briefly outline the Intro hook, Body, and Conclusion)
* **${isKorean ? '기대 효과' : 'Expected Outcome'}:** (Why will this work?)

**Option 2:**
...

**Option 3:**
...  `;


    try {
        const result = await model.generateContent(prompt);
        const response = await result.response;
        return response.text();
    } catch (error) {
        console.error('Gemini Analysis Error:', error);
        return 'Analysis failed.';
    }
};

export const generateKeywordAdvice = async (
    analysis: {
        keyword: string;
        avgViews: number;
        avgSubs: number;
        opportunityScore: number;
        topTags: { tag: string }[];
    },
    language: 'ko' | 'en'
) => {
    const isKorean = language === 'ko';
    
    const prompt = isKorean ? `
      당신은 유튜브 SEO 전문가입니다. 다음 데이터를 바탕으로 키워드 "${analysis.keyword}"에 대한 분석을 제공해주세요.
      
      지표:
      - 평균 조회수: ${Math.round(analysis.avgViews).toLocaleString()}
      - 경쟁 채널 평균 구독자 수: ${Math.round(analysis.avgSubs).toLocaleString()}
      - 기회 점수: ${analysis.opportunityScore.toFixed(2)} (조회수 대비 구독자 비율)
      - 상위 사용 태그: ${analysis.topTags.map(t => t.tag).join(', ')}

      과제:
      1. 기회 점수 해석 (경쟁이 심한지, 아니면 콘텐츠 틈새시장인지).
      2. 이 키워드로 상위 노출을 노리는 신규 크리에이터를 위한 구체적이고 실천 가능한 조언 3가지.
      3. 키워드를 활용한 클릭을 유도하는 제목 구조 제안.

      응답은 마크다운 형식으로 작성하고 한국어로 답변해주세요. 간결하게(200단어 이내) 작성해주세요.
    ` : `
      You are a YouTube SEO Expert. Provide an analysis for the keyword "${analysis.keyword}" based on the following data.

      Metrics:
      - Average Views: ${Math.round(analysis.avgViews).toLocaleString()}
      - Avg Competitor Subscribers: ${Math.round(analysis.avgSubs).toLocaleString()}
      - Opportunity Score: ${analysis.opportunityScore.toFixed(2)} (Views to Subs Ratio)
      - Top Tags: ${analysis.topTags.map(t => t.tag).join(', ')}

      Tasks:
      1. Interpret the Opportunity Score (Is it high competition or a niche opportunity?).
      2. Provide 3 concrete, actionable tips for a new creator targeting this keyword.
      3. Suggest high-CTR title structures using this keyword.

      Response format: Markdown. Maintain concise (under 200 words).
    `;

    try {
        const result = await model.generateContent(prompt);
        const response = await result.response;
        return response.text();
    } catch (error) {
        console.error('Gemini Analysis Error:', error);
        return isKorean ? "AI 분석을 생성하는데 실패했습니다." : "Failed to generate AI analysis.";
    }
};
