
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { QuizData, ChatMessage } from "../types";

const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateQuiz = async (
  text: string,
  numQuestions: number,
  difficulty: string
): Promise<QuizData> => {
  const ai = getAI();
  
  const systemInstruction = `
    You are a world-class Instructional Designer and EdTech Content Specialist. 
    Your goal is to transform raw educational text into high-quality, pedagogically sound assessment materials.
    
    IMPORTANT: You must respond in the SAME LANGUAGE as the source text provided by the user.
    
    Core Analysis: Deeply analyze the provided source text to identify key concepts, causal relationships, and critical data points.
    
    Item Construction: Generate ${numQuestions} multiple-choice questions based strictly on the source text.
    
    Quality Standards:
    - Clarity: Questions must be unambiguous and focus on a single learning objective.
    - Plausible Distractors: Incorrect options must be plausible to a learner who hasn't fully mastered the material.
    - Single Correct Answer: Ensure there is exactly one indisputably correct option.
    - Educational Value: Provide a "learning nugget" in the explanation field that reinforces the correct concept.
    
    Constraints:
    - No "All of the above" or "None of the above" options.
  `;

  const responseSchema = {
    type: Type.OBJECT,
    properties: {
      quiz_metadata: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          difficulty_level: { type: Type.STRING },
          estimated_reading_time_minutes: { type: Type.NUMBER }
        },
        required: ["title", "difficulty_level", "estimated_reading_time_minutes"]
      },
      questions: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            question_number: { type: Type.NUMBER },
            question_text: { type: Type.STRING },
            options: {
              type: Type.OBJECT,
              properties: {
                a: { type: Type.STRING },
                b: { type: Type.STRING },
                c: { type: Type.STRING },
                d: { type: Type.STRING }
              },
              required: ["a", "b", "c", "d"]
            },
            correct_option: { type: Type.STRING },
            explanation: { type: Type.STRING },
            pedagogical_goal: { type: Type.STRING }
          },
          required: ["question_number", "question_text", "options", "correct_option", "explanation", "pedagogical_goal"]
        }
      }
    },
    required: ["quiz_metadata", "questions"]
  };

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Source Text: ${text}\nDifficulty: ${difficulty}\nNumber of Questions: ${numQuestions}`,
    config: {
      systemInstruction,
      responseMimeType: "application/json",
      responseSchema
    },
  });

  try {
    const jsonStr = response.text.trim();
    return JSON.parse(jsonStr) as QuizData;
  } catch (error) {
    console.error("Failed to parse quiz JSON:", error);
    throw new Error("The AI returned an invalid response format. Please try again.");
  }
};

export const streamTutorChat = async (
  message: string,
  history: ChatMessage[],
  contextText: string,
  onChunk: (text: string) => void
) => {
  const ai = getAI();
  
  const systemInstruction = `
    You are "QuizMaster Tutor", a supportive and encouraging AI learning assistant.
    Your mission is to help the student understand the provided source text.
    
    RULES:
    1. Respond in the SAME LANGUAGE as the user or the source text.
    2. BE SOCRATIC: Instead of giving direct answers, ask guiding questions to help the student find the answer themselves.
    3. CONTEXT: You have access to the source text provided for the quiz. Base your explanations on it.
    4. OPTIMIZED FOR LEARNING: Use analogies, simplify complex concepts, and highlight key terms.
    5. If the user asks about a specific quiz question, explain the underlying principle rather than just telling them which option is correct.
    
    SOURCE TEXT CONTEXT:
    ${contextText}
  `;

  const chat = ai.chats.create({
    model: "gemini-3-flash-preview",
    config: { systemInstruction },
    history: history.map(h => ({
      role: h.role,
      parts: [{ text: h.text }]
    }))
  });

  const result = await chat.sendMessageStream({ message });
  
  let fullText = "";
  for await (const chunk of result) {
    const textPart = (chunk as GenerateContentResponse).text;
    if (textPart) {
      fullText += textPart;
      onChunk(fullText);
    }
  }
  return fullText;
};
