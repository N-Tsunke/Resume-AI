
import { GoogleGenAI, Type } from "@google/genai";
import { ResumeData, AtsAnalysis } from "../types";

const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const analyzeResumeMatching = async (resume: ResumeData, jobDescription: string): Promise<AtsAnalysis> => {
  const ai = getAI();
  const prompt = `
    Act as a professional ATS (Applicant Tracking System) and HR Expert.
    Analyze the following resume against the provided Job Description.
    
    RESUME DATA:
    ${JSON.stringify(resume, null, 2)}

    JOB DESCRIPTION:
    ${jobDescription}

    Provide a detailed analysis in JSON format focusing on ATS compatibility.
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: prompt,
    config: {
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          score: { type: Type.NUMBER, description: "Overall match score from 0 to 100" },
          matchingKeywords: { type: Type.ARRAY, items: { type: Type.STRING } },
          missingKeywords: { type: Type.ARRAY, items: { type: Type.STRING } },
          suggestions: { type: Type.ARRAY, items: { type: Type.STRING } },
          jobTitleMatch: { type: Type.BOOLEAN },
          contentQuality: { type: Type.NUMBER, description: "Quality of bullet points 0-100" }
        },
        required: ["score", "matchingKeywords", "missingKeywords", "suggestions", "jobTitleMatch", "contentQuality"]
      }
    }
  });

  return JSON.parse(response.text || '{}') as AtsAnalysis;
};

export const optimizeResumeContent = async (resume: ResumeData, jobDescription: string): Promise<ResumeData> => {
  const ai = getAI();
  const prompt = `
    Act as a professional Resume Writer. 
    Rewrite and optimize the professional summary and experience bullet points of the resume to better align with the target job description while maintaining factual accuracy.
    Ensure keywords from the job description are naturally integrated (ATS Optimization).
    Use strong action verbs and quantifiable metrics where possible.

    RESUME DATA:
    ${JSON.stringify(resume, null, 2)}

    JOB DESCRIPTION:
    ${jobDescription}

    Return the updated ResumeData object in JSON format.
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: prompt,
    config: {
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          fullName: { type: Type.STRING },
          email: { type: Type.STRING },
          phone: { type: Type.STRING },
          location: { type: Type.STRING },
          website: { type: Type.STRING },
          linkedin: { type: Type.STRING },
          summary: { type: Type.STRING },
          jobTitle: { type: Type.STRING },
          industry: { type: Type.STRING },
          careerGoals: { type: Type.STRING },
          skills: { type: Type.ARRAY, items: { type: Type.STRING } },
          experience: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                company: { type: Type.STRING },
                position: { type: Type.STRING },
                location: { type: Type.STRING },
                startDate: { type: Type.STRING },
                endDate: { type: Type.STRING },
                current: { type: Type.BOOLEAN },
                description: { type: Type.STRING }
              }
            }
          },
          education: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                school: { type: Type.STRING },
                degree: { type: Type.STRING },
                field: { type: Type.STRING },
                graduationDate: { type: Type.STRING }
              }
            }
          },
          projects: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                name: { type: Type.STRING },
                description: { type: Type.STRING },
                link: { type: Type.STRING }
              }
            }
          }
        }
      }
    }
  });

  return JSON.parse(response.text || '{}') as ResumeData;
};
