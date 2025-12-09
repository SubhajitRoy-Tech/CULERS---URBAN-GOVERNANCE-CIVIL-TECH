import { GoogleGenAI, Type } from "@google/genai";
import { IssueType } from "../types";

const getApiKey = () => {
    const key = process.env.API_KEY;
    if (!key) {
        // In a real app, you'd have a more robust way of handling this.
        // For this demo, we'll alert the user.
        alert("API_KEY environment variable not set. Predictive features will not work.");
        return null;
    }
    return key;
};

export const getPredictiveWarning = async (kpiData: { title: string; value: string }[]): Promise<string> => {
    const apiKey = getApiKey();
    if (!apiKey) return "AI service unavailable: API key not configured.";

    try {
        const ai = new GoogleGenAI({ apiKey });

        const prompt = `You are an AI for a city's command center. Based on this live data, generate a concise, actionable predictive warning of 15 words or less.
        Data:
        - ${kpiData[0].title}: ${kpiData[0].value}
        - ${kpiData[1].title}: ${kpiData[1].value}
        - ${kpiData[2].title}: ${kpiData[2].value}

        Example output: High congestion risk I-95 South in 2 hours due to event.
        
        Warning:`;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });

        if (response.text) {
            return response.text.trim();
        } else {
            return "No prediction available at this time.";
        }
    } catch (error) {
        console.error("Error fetching predictive warning:", error);
        return "Error generating prediction. Check console for details.";
    }
};

export const getAICategory = async (description: string): Promise<IssueType | null> => {
    const apiKey = getApiKey();
    if (!apiKey || !description) return null;

    try {
        const ai = new GoogleGenAI({ apiKey });
        const validCategories = Object.values(IssueType).join(', ');
        const prompt = `Classify the following citizen issue description into one of these exact categories: ${validCategories}. Respond with only the category name. Description: "${description}"`;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });
        
        const category = response.text?.trim() as IssueType;
        if (category && Object.values(IssueType).includes(category)) {
            return category;
        }
        return null;
    } catch (error) {
        console.error("Error fetching AI category:", error);
        return null;
    }
};

export const getDataSummary = async (resolutionData: any, issueTypeData: any): Promise<string> => {
    const apiKey = getApiKey();
    if (!apiKey) return "AI summary is unavailable: API key not configured.";
    
    try {
        const ai = new GoogleGenAI({ apiKey });
        const prompt = `You are a data analyst for a city. Summarize the following data in 2-3 concise, easy-to-understand sentences for a public audience.
        
        Data on Average Service Resolution Speed (in days): ${JSON.stringify(resolutionData)}
        Data on Issue Types by Volume: ${JSON.stringify(issueTypeData)}

        Summary:`;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });

        return response.text?.trim() ?? "Could not generate a summary at this time.";

    } catch (error) {
        console.error("Error fetching data summary:", error);
        return "Error generating data summary. Check console for details.";
    }
};

export const getAIWeightSuggestions = async (goal: string): Promise<Record<string, number> | null> => {
    const apiKey = getApiKey();
    if (!apiKey) return null;

    try {
        const ai = new GoogleGenAI({ apiKey });
        const prompt = `You are a city operations AI consultant. Your goal is to "${goal}". Suggest optimal weights (0-100) for the following parameters to achieve this goal.`;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        transitPriority: { type: Type.INTEGER },
                        congestionSensitivity: { type: Type.INTEGER },
                        eventImpactFactor: { type: Type.INTEGER },
                        wasteOptimization: { type: Type.INTEGER },
                        potholeUrgency: { type: Type.INTEGER },
                        photoImpact: { type: Type.INTEGER },
                        multiReportEscalation: { type: Type.INTEGER },
                    },
                },
            },
        });
        
        const jsonStr = response.text.trim();
        return JSON.parse(jsonStr);

    } catch (error) {
        console.error("Error fetching AI weight suggestions:", error);
        alert("Failed to get AI suggestions. Please check the console for details.");
        return null;
    }
};
