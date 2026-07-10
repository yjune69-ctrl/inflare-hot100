var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// server.ts
var import_express = __toESM(require("express"), 1);
var import_path = __toESM(require("path"), 1);
var import_vite = require("vite");
var import_genai = require("@google/genai");
var import_dotenv = __toESM(require("dotenv"), 1);
import_dotenv.default.config();
var app = (0, import_express.default)();
var PORT = 3e3;
app.use(import_express.default.json({ limit: "20mb" }));
app.use(import_express.default.urlencoded({ limit: "20mb", extended: true }));
var aiClient = null;
function getGeminiClient() {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key || key === "MY_GEMINI_API_KEY") {
      throw new Error("GEMINI_API_KEY environment variable is missing or unconfigured. Please configure it in Settings > Secrets.");
    }
    aiClient = new import_genai.GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build"
        }
      }
    });
  }
  return aiClient;
}
app.post("/api/analyze-influencer", async (req, res) => {
  try {
    const { name, platform, handle, profileUrl, category, screenshot } = req.body;
    if (!name || !platform || !handle) {
      return res.status(400).json({ error: "Name, platform, and handle are required fields." });
    }
    const ai = getGeminiClient();
    let systemInstruction = `You are the chief editor of InFlare Magazine and the chairman of the GLOBAL INFLUENCER EXPO (GIE) awards committee. 
Your job is to evaluate influencers who want to apply to be ranked on the live InFlare HOT100 Leaderboard.
You must review their stats, handle, platform, and profile screenshots if provided. 
Analyze the metrics (engagement rate, style, content theme, and follower growth potential) and output a highly realistic, professional, sophisticated, and encouraging ranking evaluation.
Keep the verdict and reviewComment in fluent, elegant, and modern Korean (\uD55C\uAD6D\uC5B4), matching a luxury editorial style.
Assign them an 'InFlare Score' (from 60.0 to 98.5) based on their social metrics and content quality. Give a high but realistic score.
Estimate their InFlare HOT100 Rank (e.g. between #11 and #100, do not rank them above #5 to preserve the absolute top tier, unless they have extremely viral stats).`;
    const contents = [];
    let promptText = `Evaluate the following influencer for the InFlare HOT100 chart:
- Name: ${name}
- Handle: ${handle}
- Platform: ${platform}
- Category: ${category || "General Lifestyle"}
- Profile URL: ${profileUrl || "Not provided"}

Please extract or estimate:
1. Estimated Followers count (e.g. "1.5M", "420K", "82K").
2. Estimated Engagement Rate (percentage, e.g. 4.8).
3. Estimated Growth Rate over last 3 months (percentage, e.g. 15.4).
4. Calculated InFlare Score (between 60.0 and 98.5) based on content, engagement, and potential.
5. Estimated Rank in the top 100 chart (e.g. between 11 and 100).
6. Short verdict (one-sentence powerful Korean summary like '\uBE44\uC8FC\uC5BC\uACFC \uB304\uC2A4 \uCC4C\uB9B0\uC9C0\uC5D0\uC11C \uD3ED\uBC1C\uC801\uC778 \uC131\uC7A5\uC138\uB97C \uBCF4\uC5EC\uC8FC\uB294 \uBDF0\uD2F0 \uD06C\uB9AC\uC5D0\uC774\uD130').
7. Detailed review comment (2-3 sentences in elegant Korean summarizing content quality, brand CF suitability, and InFlare Magazine feature potential).`;
    if (screenshot) {
      const mimeTypeMatch = screenshot.match(/^data:(image\/\w+);base64,/);
      let mimeType = "image/png";
      let data = screenshot;
      if (mimeTypeMatch) {
        mimeType = mimeTypeMatch[1];
        data = screenshot.replace(/^data:image\/\w+;base64,/, "");
      }
      contents.push({
        inlineData: {
          mimeType,
          data
        }
      });
      promptText += `
[ACTION REQUIRED] Carefully analyze the attached profile screenshot/capture to extract exact followers, likes, views, content theme, and aesthetic layout style. Adjust the score and reviewComment accordingly.`;
    }
    contents.push({ text: promptText });
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: import_genai.Type.OBJECT,
          properties: {
            name: { type: import_genai.Type.STRING },
            platform: { type: import_genai.Type.STRING },
            handle: { type: import_genai.Type.STRING },
            category: { type: import_genai.Type.STRING },
            followersEst: { type: import_genai.Type.STRING, description: "Estimated follower count formatted, e.g., '1.2M' or '450K'" },
            engagementRate: { type: import_genai.Type.NUMBER, description: "Calculated engagement rate as percentage, e.g., 5.4" },
            growthRate: { type: import_genai.Type.NUMBER, description: "Calculated follower growth rate as percentage, e.g., 18.2" },
            score: { type: import_genai.Type.NUMBER, description: "InFlare score between 60.0 and 98.5, e.g., 88.5" },
            estimatedRank: { type: import_genai.Type.INTEGER, description: "Estimated HOT100 rank between 11 and 100" },
            verdict: { type: import_genai.Type.STRING, description: "A summary verdict sentence in elegant Korean" },
            reviewComment: { type: import_genai.Type.STRING, description: "Detailed editorial review & branding potential comments in beautiful Korean" }
          },
          required: ["name", "platform", "handle", "category", "followersEst", "engagementRate", "growthRate", "score", "estimatedRank", "verdict", "reviewComment"]
        }
      }
    });
    const text = response.text;
    if (!text) {
      throw new Error("Gemini API returned an empty response.");
    }
    const result = JSON.parse(text.trim());
    res.json(result);
  } catch (error) {
    console.error("InFlare Analyzer Server Error:", error);
    res.status(500).json({
      error: error.message || "An error occurred during influencer evaluation.",
      details: "Please ensure your GEMINI_API_KEY is properly configured and valid."
    });
  }
});
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await (0, import_vite.createServer)({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
    console.log("Vite development middleware integrated.");
  } else {
    const distPath = import_path.default.join(process.cwd(), "dist");
    app.use(import_express.default.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(import_path.default.join(distPath, "index.html"));
    });
    console.log("Serving production static files from dist.");
  }
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`InFlare server successfully running on http://0.0.0.0:${PORT}`);
  });
}
startServer();
//# sourceMappingURL=server.cjs.map
