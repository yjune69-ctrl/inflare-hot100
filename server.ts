import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3000;

// Increase request size limits to support base64 profile screenshots
app.use(express.json({ limit: '20mb' }));
app.use(express.urlencoded({ limit: '20mb', extended: true }));

// Lazy init of Gemini SDK helper
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key || key === 'MY_GEMINI_API_KEY') {
      throw new Error('GEMINI_API_KEY environment variable is missing or unconfigured. Please configure it in Settings > Secrets.');
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

// REST API for influencer analysis powered by Gemini 3.5 Flash
app.post('/api/analyze-influencer', async (req, res) => {
  try {
    const { name, platform, handle, profileUrl, category, screenshot } = req.body;

    if (!name || !platform || !handle) {
      return res.status(400).json({ error: 'Name, platform, and handle are required fields.' });
    }

    const ai = getGeminiClient();

    let systemInstruction = `You are the chief editor of InFlare Magazine and the chairman of the GLOBAL INFLUENCER EXPO (GIE) awards committee. 
Your job is to evaluate influencers who want to apply to be ranked on the live InFlare HOT100 Leaderboard.
You must review their stats, handle, platform, and profile screenshots if provided. 
Analyze the metrics (engagement rate, style, content theme, and follower growth potential) and output a highly realistic, professional, sophisticated, and encouraging ranking evaluation.
Keep the verdict and reviewComment in fluent, elegant, and modern Korean (한국어), matching a luxury editorial style.
Assign them an 'InFlare Score' (from 60.0 to 98.5) based on their social metrics and content quality. Give a high but realistic score.
Estimate their InFlare HOT100 Rank (e.g. between #11 and #100, do not rank them above #5 to preserve the absolute top tier, unless they have extremely viral stats).`;

    const contents: any[] = [];
    
    let promptText = `Evaluate the following influencer for the InFlare HOT100 chart:
- Name: ${name}
- Handle: ${handle}
- Platform: ${platform}
- Category: ${category || 'General Lifestyle'}
- Profile URL: ${profileUrl || 'Not provided'}

Please extract or estimate:
1. Estimated Followers count (e.g. "1.5M", "420K", "82K").
2. Estimated Engagement Rate (percentage, e.g. 4.8).
3. Estimated Growth Rate over last 3 months (percentage, e.g. 15.4).
4. Calculated InFlare Score (between 60.0 and 98.5) based on content, engagement, and potential.
5. Estimated Rank in the top 100 chart (e.g. between 11 and 100).
6. Short verdict (one-sentence powerful Korean summary like '비주얼과 댄스 챌린지에서 폭발적인 성장세를 보여주는 뷰티 크리에이터').
7. Detailed review comment (2-3 sentences in elegant Korean summarizing content quality, brand CF suitability, and InFlare Magazine feature potential).`;

    if (screenshot) {
      // Decode base64
      const mimeTypeMatch = screenshot.match(/^data:(image\/\w+);base64,/);
      let mimeType = 'image/png';
      let data = screenshot;
      
      if (mimeTypeMatch) {
        mimeType = mimeTypeMatch[1];
        data = screenshot.replace(/^data:image\/\w+;base64,/, '');
      }

      contents.push({
        inlineData: {
          mimeType,
          data
        }
      });
      promptText += `\n[ACTION REQUIRED] Carefully analyze the attached profile screenshot/capture to extract exact followers, likes, views, content theme, and aesthetic layout style. Adjust the score and reviewComment accordingly.`;
    }

    contents.push({ text: promptText });

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents,
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            platform: { type: Type.STRING },
            handle: { type: Type.STRING },
            category: { type: Type.STRING },
            followersEst: { type: Type.STRING, description: "Estimated follower count formatted, e.g., '1.2M' or '450K'" },
            engagementRate: { type: Type.NUMBER, description: "Calculated engagement rate as percentage, e.g., 5.4" },
            growthRate: { type: Type.NUMBER, description: "Calculated follower growth rate as percentage, e.g., 18.2" },
            score: { type: Type.NUMBER, description: "InFlare score between 60.0 and 98.5, e.g., 88.5" },
            estimatedRank: { type: Type.INTEGER, description: "Estimated HOT100 rank between 11 and 100" },
            verdict: { type: Type.STRING, description: "A summary verdict sentence in elegant Korean" },
            reviewComment: { type: Type.STRING, description: "Detailed editorial review & branding potential comments in beautiful Korean" }
          },
          required: ['name', 'platform', 'handle', 'category', 'followersEst', 'engagementRate', 'growthRate', 'score', 'estimatedRank', 'verdict', 'reviewComment']
        }
      }
    });

    const text = response.text;
    if (!text) {
      throw new Error('Gemini API returned an empty response.');
    }

    const result = JSON.parse(text.trim());
    res.json(result);

  } catch (error: any) {
    console.error('InFlare Analyzer Server Error:', error);
    res.status(500).json({ 
      error: error.message || 'An error occurred during influencer evaluation.',
      details: 'Please ensure your GEMINI_API_KEY is properly configured and valid.'
    });
  }
});

// Serve Vite dev / Production SPA
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
    console.log('Vite development middleware integrated.');
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
    console.log('Serving production static files from dist.');
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`InFlare server successfully running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
