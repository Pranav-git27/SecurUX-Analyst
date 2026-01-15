import { GoogleGenAI, Type, Schema } from "@google/genai";
import { AnalysisResult, RiskLevel } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const issueSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING, description: "A concise headline for the issue (max 8 words)." },
    description: { type: Type.STRING, description: "A detailed explanation of why this is an issue or how to fix it." }
  },
  required: ["title", "description"]
};

const analysisSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    overallRiskScore: {
      type: Type.INTEGER,
      description: "A score from 0 to 100, where 100 is extremely risky and 0 is perfectly safe.",
    },
    riskLevel: {
      type: Type.STRING,
      enum: ["Low", "Medium", "High"],
      description: "The categorical risk level based on the score.",
    },
    securityIssues: {
      type: Type.ARRAY,
      items: issueSchema,
      description: "List of specific security vulnerabilities or risks found.",
    },
    uiUxIssues: {
      type: Type.ARRAY,
      items: issueSchema,
      description: "List of UI/UX design flaws related to safety and usability.",
    },
    securityImprovementSuggestions: {
      type: Type.ARRAY,
      items: issueSchema,
      description: "Actionable suggestions to improve security.",
    },
    uiUxImprovementGuidelines: {
      type: Type.ARRAY,
      items: issueSchema,
      description: "Actionable guidelines to improve UI/UX and clarity.",
    },
    summary: {
      type: Type.STRING,
      description: "A brief, non-technical executive summary of the findings.",
    },
  },
  required: [
    "overallRiskScore",
    "riskLevel",
    "securityIssues",
    "uiUxIssues",
    "securityImprovementSuggestions",
    "uiUxImprovementGuidelines",
    "summary",
  ],
};

export const analyzeContent = async (content: string, type: 'url' | 'html'): Promise<AnalysisResult> => {
  // Truncate content if it's too long to prevent payload size errors (approx 100k chars)
  const truncatedContent = content.length > 100000 ? content.slice(0, 100000) + "...[TRUNCATED]" : content;

  const prompt = `
    You are a world-class cybersecurity and secure UI/UX design analyst.
    
    Analyze the following website ${type === 'url' ? 'URL' : 'HTML source code/Text content'} for security and usability risks.
    
    Evaluate based on these criteria:
    
    SECURITY CHECKS:
    1. HTTPS / SSL usage implications (if URL provided) or Protocol references.
    2. Presence of suspicious or phishing-like UI patterns (Dark patterns).
    3. Form-related security risks (password fields, sensitive data collection).
    4. Trust indicators (contact info, policies, transparency).
    
    UI/UX SECURITY & USABILITY CHECKS:
    5. Clarity of call-to-action buttons (misleading or deceptive CTAs).
    6. Readability and content hierarchy.
    7. Consistency of layout and navigation.
    8. Error message clarity.
    9. Accessibility considerations.
    
    Content to analyze:
    """
    ${truncatedContent}
    """
    
    Return the analysis strictly in JSON format matching the schema provided.
    Ensure 'title' is short and punchy, and 'description' provides the context.
    Explain findings in simple, non-technical language.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: analysisSchema,
      },
    });

    const resultText = response.text;
    if (!resultText) {
      throw new Error("No response received from Gemini.");
    }

    const data = JSON.parse(resultText) as AnalysisResult;
    return data;

  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw error;
  }
};
