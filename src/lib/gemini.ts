import { GoogleGenerativeAI } from '@google/generative-ai';

// Initialize Gemini
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

const MODEL_NAME = 'gemini-2.5-flash';

const model = genAI.getGenerativeModel({ model: MODEL_NAME });

export const analyzePopularity = async (videos: any[], averageViews: number) => {
    const videoSummaries = videos.map(v =>
        `- Title: ${v.snippet.title}, Views: ${v.statistics.viewCount} (Avg: ${Math.floor(averageViews)})`
    ).join('\n');
    console.log(videoSummaries);

    const prompt = `
You are a top-tier YouTube Content Strategist.
Below is a list of videos from a channel that performed significantly better than the channel's average (${Math.floor(averageViews)} views).

**Input Data:**
${videoSummaries}

**Your Task:**
1. **Analyze Success Factors:** Identify the specific patterns (keywords, formats, emotional triggers, or thumbnail concepts) that drove high viewership for these videos compared to the average.
2. **Develop a Content Plan:** Based on your analysis, propose 3 new video ideas that are likely to succeed by replicating these winning factors.

**Output Format (in Korean):**
Please provide the response in Korean, structured as follows:

## 1. 📈 성과 분석 (Success Analysis)
* **공통된 성공 요인:** (What connects these high-performing videos? e.g., curiosity gap, specific keyword, problem-solving)
* **시청자 니즈 파악:** (What specific value or emotion were the viewers looking for?)

## 2. 🎬 추천 영상 기획 (Proposed Content Plan)
*Provide 3 specific video plans based on the analysis above.*

**Option 1:**
* **추천 제목 (Title Variations):** (Give 3 click-worthy title options)
* **핵심 주제 (Core Topic):**
* **영상 구성안 (Structure):** (Briefly outline the Intro hook, Body, and Conclusion)
* **기대 효과:** (Why will this work?)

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
