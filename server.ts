import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";
import { requireAuth, AuthRequest } from "./src/middleware/auth.ts";
import { getOrCreateUser } from "./src/db/users.ts";
import { getUserNotes, createNote, updateNote, deleteNote } from "./src/db/notes.ts";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  const ALLOWED_CORS_ORIGINS = new Set<string>([
    "https://localhost",
    "http://localhost",
    "capacitor://localhost",
    "ionic://localhost",
    "http://localhost:3000",
    "http://127.0.0.1:3000",
    "https://kalvigo.com",
    "https://www.kalvigo.com",
    "https://ainova.edgeone.dev",
    "https://ais-pre-cpe472qidxsbwzwgxkygmj-328685340986.asia-southeast1.run.app",
  ]);
  if (process.env.APP_URL) {
    try {
      ALLOWED_CORS_ORIGINS.add(new URL(process.env.APP_URL).origin);
    } catch {
      // Ignore invalid APP_URL
    }
  }

  app.use("/api", (req, res, next) => {
    const origin = req.headers.origin;
    if (origin) {
      const isAllowedRunApp = /^https:\/\/ais-(?:dev|pre)-[a-z0-9-]+\.[a-z0-9-]+\.run\.app$/i.test(origin);
      if (ALLOWED_CORS_ORIGINS.has(origin) || isAllowedRunApp) {
        res.setHeader("Access-Control-Allow-Origin", origin);
        res.setHeader("Vary", "Origin");
        res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
        res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
      }
    }

    if (req.method === "OPTIONS") {
      return res.status(204).end();
    }
    next();
  });

  app.use(express.json({ limit: "50mb" }));
  app.use(express.urlencoded({ limit: "50mb", extended: true }));

  // Lazy Gemini Setup
  let geminiInstance: GoogleGenAI | null = null;
  const getGenAI = (): GoogleGenAI => {
    if (!geminiInstance) {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        throw new Error("GEMINI_API_KEY environment variable is not set on the server.");
      }
      geminiInstance = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });
    }
    return geminiInstance;
  };

  // API Routes
  const callGeminiWithRetry = async (fn: (ai: GoogleGenAI) => Promise<any>, retries = 5, initialDelay = 1500) => {
    const ai = getGenAI();
    let delay = initialDelay;
    for (let i = 0; i < retries; i++) {
      try {
        return await fn(ai);
      } catch (error: any) {
        const errMsg = (error.message || '').toLowerCase();
        const errStr = JSON.stringify(error).toLowerCase();
        const isQuota = 
          errMsg.includes('429') || 
          errMsg.includes('quota') || 
          errMsg.includes('resource_exhausted') || 
          errStr.includes('429') || 
          errStr.includes('quota') || 
          error.status === 429;

        const isTransient = 
          isQuota ||
          errMsg.includes('503') || 
          errMsg.includes('500') ||
          errMsg.includes('internal') ||
          errMsg.includes('high demand') || 
          errMsg.includes('unavailable') || 
          errMsg.includes('overloaded') ||
          errStr.includes('503') ||
          errStr.includes('500') ||
          error.status === 503 || 
          error.status === 500;

        if (isTransient && i < retries - 1) {
          let waitMs = delay;
          // Attempt to extract recommended delay e.g., "retry in 18.16s" or "retryDelay": "18s"
          const match = errMsg.match(/retry in (\d+)(?:\.\d+)?s/i) || errStr.match(/retrydelay["']?:\s*["']?(\d+)/i);
          if (match && match[1]) {
            const parsedSeconds = parseInt(match[1], 10);
            if (!isNaN(parsedSeconds) && parsedSeconds > 0 && parsedSeconds <= 15) {
              waitMs = (parsedSeconds + 1) * 1000;
            }
          }

          console.log(`Gemini API busy/rate limited (Attempt ${i + 1}/${retries}), retrying in ${waitMs}ms...`);
          await new Promise(resolve => setTimeout(resolve, waitMs));
          delay *= 1.8;
          continue;
        }

        if (isQuota) {
          throw new Error("Gemini API rate limit reached. Please wait a few seconds and try again.");
        }
        throw error;
      }
    }
  };

  const cleanAndParseJSON = (rawText: string, fallbackDefault: any = {}) => {
    if (!rawText || typeof rawText !== "string") return fallbackDefault;
    let cleaned = rawText.trim();

    // Strip markdown code fences if present (e.g. ```json ... ```)
    if (cleaned.startsWith("```")) {
      cleaned = cleaned.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "").trim();
    }

    // Isolate JSON object/array if there's extra leading/trailing text
    const firstBrace = cleaned.indexOf('{');
    const firstBracket = cleaned.indexOf('[');
    let startIdx = -1;
    if (firstBrace !== -1 && firstBracket !== -1) {
      startIdx = Math.min(firstBrace, firstBracket);
    } else {
      startIdx = firstBrace !== -1 ? firstBrace : firstBracket;
    }

    if (startIdx !== -1) {
      const lastBrace = cleaned.lastIndexOf('}');
      const lastBracket = cleaned.lastIndexOf(']');
      const endIdx = Math.max(lastBrace, lastBracket);
      if (endIdx > startIdx) {
        cleaned = cleaned.substring(startIdx, endIdx + 1);
      }
    }

    try {
      return JSON.parse(cleaned);
    } catch (err1) {
      console.warn("Standard JSON.parse failed, attempting control char cleanup...", err1);
      const sanitized = cleaned.replace(/[\u0000-\u001F\u007F-\u009F]/g, (char) => {
        if (char === '\n') return '\\n';
        if (char === '\r') return '\\r';
        if (char === '\t') return '\\t';
        return '';
      });
      try {
        return JSON.parse(sanitized);
      } catch (err2) {
        console.error("cleanAndParseJSON failed to parse text:", rawText);
        if (fallbackDefault && (Object.keys(fallbackDefault).length > 0 || Array.isArray(fallbackDefault))) {
          return fallbackDefault;
        }
        throw new Error("Received non-JSON response from AI model.");
      }
    }
  };

  app.post("/api/summarize", async (req, res) => {
    try {
      const { content, style = "general", length = "medium", customPrompt, targetLanguage } = req.body;
      if (!content) return res.status(400).json({ error: "Content is required" });

      const langInstruction = targetLanguage ? `\n\nCRITICAL LANGUAGE REQUIREMENT: Write the ENTIRE summary exclusively in ${targetLanguage}. Do not use English unless proper nouns.` : "";

      let styleInstruction = "";
      if (style === "transcript") {
        styleInstruction = `
You are an expert academic transcript synthesizer. The provided text is a lecture transcript, which may contain spoken colloquialisms, filler words, repetitive explanations, speaker transitions, and class announcements.
Your goal is to parse and clean this spoken word audio transcript, extracting high-quality, academic-grade educational notes.
Structure your summary with these clear Markdown headers:
1. **Lecture Overview & Core Thesis**: Summarize the overarching lesson topic and its academic relevance in 2-3 sentences.
2. **Sequential Lecture Roadmap**: Detail the major topics covered in chronological order, using bullet points with brief summaries.
3. **Key Concepts & Technical Vocabulary**: Extract and define key technical terms, theories, formulas, equations, or names mentioned.
4. **Interactive Discussion / Q&A Insights**: Highlight any notable student questions, debates, and the professor's responses.
5. **Action Items & Logistics**: Note any deadlines, homework assignments, recommended reading, exam announcements, or logistics.
`;
      } else if (style === "study-guide") {
        styleInstruction = `
You are a master academic curriculum designer. Create a highly structured Study Guide from the provided material.
Use clear hierarchical markdown headings, conceptual grouping, bold terms, and key takeaway boxes.
Conclude with 3-5 high-quality "Active Recall Review Questions" to help the student test their comprehension of the topics.
`;
      } else if (style === "flashcards") {
        styleInstruction = `
You are an expert educational flashcard creator. Convert the provided notes into a series of active recall flashcards in a clear Markdown format.
For each flashcard, format it as follows:
### Card [Number]: [Concept Name]
**Question**: [Core conceptual question testing active recall]
**Answer**: [Concise, accurate answer with explanation]
---
Create a comprehensive set that covers the most important ideas in the text.
`;
      } else if (style === "executive") {
        styleInstruction = `
Provide a high-level executive briefing. Condense the entire material into a single, punchy TL;DR statement, followed by a brief summary paragraph, and exactly 3-5 high-impact bullet points of the critical takeaways.
`;
      } else {
        styleInstruction = `
Create a beautifully formatted general summary of the notes, highlighting key ideas, main arguments, and bulleted take-aways.
`;
      }

      let lengthInstruction = "";
      if (length === "short") {
        lengthInstruction = "The resulting synthesis MUST be extremely brief, concise, and focused purely on high-level points (approx. 100-200 words).";
      } else if (length === "detailed") {
        lengthInstruction = "The resulting synthesis MUST be deeply thorough, comprehensive, and detailed, expanding on concepts, logic, and nuances to preserve as much academic value as possible (approx. 500-1000 words).";
      } else {
        lengthInstruction = "The resulting synthesis should be of a balanced, medium length, offering a good mix of detail and brevity (approx. 300-500 words).";
      }

      let customInstruction = "";
      if (customPrompt && customPrompt.trim()) {
        customInstruction = `In addition, follow these specific instructions provided by the student: "${customPrompt.trim()}"`;
      }

      const prompt = `Please process and summarize the following learning content.

[CONTENT TO PROCESS]:
${content}

[INSTRUCTIONS]:
${styleInstruction}
${lengthInstruction}
${customInstruction}
${langInstruction}

Write with academic precision and clarity, maintaining a supportive scholarly tone. Ensure the output is formatted beautifully with Markdown.`;

      const response = await callGeminiWithRetry((ai) => ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt,
        config: {
          systemInstruction: "You are the 'Nexus AI Synthesis Architect'. Your mission is to help students digest, condense, and organize complex learning material and long lecture transcripts into beautiful, highly structured, academic-grade summaries.",
        }
      }));

      res.json({ summary: response.text });
    } catch (error: any) {
      console.error("Gemini Error:", error);
      res.status(500).json({ error: error.message });
    }
  });

  // Gemini Tutor Chat
  app.post("/api/chat", async (req, res) => {
    try {
      const { messages, systemInstruction: customSystemInstruction } = req.body;
      if (!messages || !Array.isArray(messages)) {
        return res.status(400).json({ error: "Messages array is required" });
      }

      // Extract any system messages and append to systemInstruction
      const systemMessages = messages.filter((m: any) => m.role === 'system' || m.role === 'developer');
      const systemParts: string[] = [];
      if (customSystemInstruction) {
        systemParts.push(customSystemInstruction);
      }
      for (const sm of systemMessages) {
        const text = sm.content || sm.text || '';
        if (text) systemParts.push(text);
      }

      let systemPrompt = "You are the 'Nexus AI Tutor', a highly sophisticated and encouraging academic guide. You help students understand complex concepts, analyze their uploaded notes, and provide structured learning advice. Keep your tone scholarly yet accessible. Use markdown for formatting.";
      if (systemParts.length > 0) {
        systemPrompt = `${systemParts.join('\n\n')}\n\n${systemPrompt}`;
      }

      // Filter out system messages so only valid 'user' and 'model' roles are sent in contents
      const nonSystemMessages = messages.filter((m: any) => m.role !== 'system' && m.role !== 'developer');
      const formattedMessages = nonSystemMessages.map((m: any) => ({
        role: m.role === 'assistant' || m.role === 'model' ? 'model' : 'user',
        parts: m.parts || [{ text: m.content || m.text || '' }]
      }));

      // Ensure contents are non-empty and start with a 'user' turn
      if (formattedMessages.length === 0) {
        formattedMessages.push({ role: 'user', parts: [{ text: 'Hello' }] });
      } else if (formattedMessages[0].role === 'model') {
        formattedMessages.unshift({ role: 'user', parts: [{ text: 'Hello, please help me with my study questions.' }] });
      }

      const response = await callGeminiWithRetry((ai) => ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: formattedMessages,
        config: {
          systemInstruction: systemPrompt,
        }
      }));

      res.json({ reply: response.text });
    } catch (error: any) {
      console.error("Gemini Chat Error:", error);
      res.status(500).json({ error: error.message || "Failed to process chat message." });
    }
  });

  // Gemini Test & Exam Generation
  app.post("/api/quiz/generate", async (req, res) => {
    try {
      const { material, quizType, difficulty, count, fileData, mimeType, questionTypes, customInstructions, targetLanguage } = req.body;
      if (!material && !fileData) {
        return res.status(400).json({ error: "Learning material or an uploaded file is required to generate a test." });
      }

      // Map single quizType if questionTypes array is not provided
      const typesList = questionTypes && Array.isArray(questionTypes) && questionTypes.length > 0
        ? questionTypes
        : [quizType || 'multiple-choice'];

      const langRule = targetLanguage ? `\n\nCRITICAL LANGUAGE MANDATE: Generate ALL question text, options, answers, explanations, titles, and instructions exclusively in ${targetLanguage}.` : '';

      const promptSpecs = `Generate an advanced scholarly academic test or exam with exactly ${count || 5} questions based on the learning material.
The test should be of difficulty level: ${difficulty || 'Scholar'}.
The question pool must consist strictly of these question types: ${typesList.join(', ')}.

Instructions for each question type:
- 'multiple-choice': Provide exactly 4 unique options. The 'correctAnswer' must be the exact text of one option.
- 'true-false': Provide options in the target language (e.g. True/False translated if applicable). The 'correctAnswer' must match one of those options.
- 'short-answer': Provide an empty array [] in 'options'. The 'correctAnswer' must be a highly accurate model answer.
- 'multi-select': Provide exactly 4 options. The 'correctAnswer' must be a comma-separated list of the correct options.

Additional Custom Instructions/Branding:
${customInstructions || "Generate professional academic questions testing high-level comprehension and conceptual logic."}
${langRule}

Provide detailed scholarly explanations for why the correct answer is right and other alternatives are suboptimal. All fields in the response schema are strictly required.`;

      let contents: any;
      if (fileData && mimeType) {
        contents = {
          parts: [
            {
              inlineData: {
                data: fileData,
                mimeType: mimeType
              }
            },
            {
              text: `Analyze the uploaded document or image and generate a rigorous academic exam.\n\n${promptSpecs}`
            }
          ]
        };
      } else {
        contents = `Study material:\n${material}\n\n${promptSpecs}`;
      }

      const response = await callGeminiWithRetry((ai) => ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: contents,
        config: {
          systemInstruction: "You are the 'Nexus AI Exam Architect & Scholar Council'. Your job is to analyze learning resources and formulate elite, high-fidelity exams in JSON format with precise structure.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING, description: "A formal, scholarly and captivating academic title for this examination" },
              instructions: { type: Type.STRING, description: "Official exam instructions detailing rules, duration, and cognitive expectations." },
              questions: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.STRING, description: "Unique question id, e.g., q1, q2" },
                    question: { type: Type.STRING, description: "The exam question text" },
                    type: { type: Type.STRING, description: "Must be exactly one of: 'multiple-choice', 'true-false', 'short-answer', 'multi-select'" },
                    options: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING },
                      description: "List of choices. Must be empty [] for 'short-answer', exactly ['True', 'False'] for 'true-false', and exactly 4 options for 'multiple-choice' or 'multi-select'."
                    },
                    correctAnswer: { type: Type.STRING, description: "The correct value. Exact string from options for MCQ/TF; comma-separated string for multi-select; model response for short-answer." },
                    explanation: { type: Type.STRING, description: "In-depth pedagogical breakdown of the correct answer and logic." },
                    points: { type: Type.INTEGER, description: "Assigned credit weight for this question, e.g. 5, 10, or 15 points based on difficulty." }
                  },
                  required: ["id", "question", "type", "options", "correctAnswer", "explanation", "points"]
                }
              }
            },
            required: ["title", "instructions", "questions"]
          }
        }
      }));

      const testData = cleanAndParseJSON(response.text, {
        title: "Scholarship Assessment",
        instructions: "Complete all questions.",
        questions: []
      });
      res.json(testData);
    } catch (error: any) {
      console.error("Gemini Test Generation Error:", error);
      res.status(500).json({ error: error.message || "Failed to generate examination." });
    }
  });

  // Gemini Flashcards Generation Route
  app.post("/api/flashcards/generate", async (req, res) => {
    try {
      const { material, topic, count, fileData, mimeType, targetLanguage } = req.body;
      if (!material && !fileData && !topic) {
        return res.status(400).json({ error: "Learning material, topic, or file is required to generate flashcards." });
      }

      const langRule = targetLanguage ? `\n\nCRITICAL LANGUAGE MANDATE: Generate ALL deck titles, descriptions, card fronts (questions/terms), card backs (answers/definitions), and hints exclusively in ${targetLanguage}.` : '';

      const promptSpecs = `Generate an elite study flashcard deck with exactly ${count || 10} high-yield flashcards.
Topic / Focus: ${topic || 'General Mastery'}

Instructions for flashcard creation:
1. 'front': Pose a clear, concise question, concept, or term.
2. 'back': Provide a thorough, precise, and easily digestible explanation, answer, or definition.
3. 'hint': Provide a subtle conceptual clue or mnemonic device to assist recall.

${langRule}

Make the flashcards highly effective for active recall and spaced repetition learning. All fields are required.`;

      let contents: any;
      if (fileData && mimeType) {
        contents = {
          parts: [
            {
              inlineData: {
                data: fileData,
                mimeType: mimeType
              }
            },
            {
              text: `Analyze the uploaded document/image and generate a flashcard study deck.\n\n${promptSpecs}`
            }
          ]
        };
      } else {
        contents = `Learning Material / Text:\n${material || topic}\n\n${promptSpecs}`;
      }

      const response = await callGeminiWithRetry((ai) => ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: contents,
        config: {
          systemInstruction: "You are the 'Nexus AI Flashcard Master & Pedagogy Specialist'. You specialize in transforming complex academic documents into atomic, active-recall flashcard decks.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              deckTitle: { type: Type.STRING, description: "Captivating title for the flashcard deck" },
              deckDescription: { type: Type.STRING, description: "Brief summary of what this deck covers" },
              cards: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.STRING, description: "Unique card id, e.g. c1, c2" },
                    front: { type: Type.STRING, description: "Front side of card: Question, term, or prompt" },
                    back: { type: Type.STRING, description: "Back side of card: Answer, definition, or key takeaway" },
                    hint: { type: Type.STRING, description: "Subtle hint or mnemonic aid" }
                  },
                  required: ["id", "front", "back"]
                }
              }
            },
            required: ["deckTitle", "deckDescription", "cards"]
          }
        }
      }));

      const deckData = cleanAndParseJSON(response.text, {
        deckTitle: topic || "Study Flashcard Deck",
        deckDescription: "Flashcards generated from learning materials",
        cards: []
      });
      res.json(deckData);
    } catch (error: any) {
      console.error("Gemini Flashcard Generation Error:", error);
      res.status(500).json({ error: error.message || "Failed to generate flashcards." });
    }
  });

  // Gemini Short Answer AI Evaluation / Grading Route
  app.post("/api/test/grade-essay", async (req, res) => {
    try {
      const { question, modelAnswer, studentAnswer, points } = req.body;
      if (!question || !studentAnswer) {
        return res.status(400).json({ error: "Missing required parameters for short answer evaluation." });
      }

      const prompt = `Evaluate the student's short answer response compared to the academic model answer. Be constructive but maintain rigorous scholarly standards.

Question: ${question}
Model Answer: ${modelAnswer}
Student's Submitted Answer: ${studentAnswer}
Maximum Score Allowed: ${points || 10}

Provide a fair integer grade (between 0 and ${points || 10}) and highly specific feedback detailing which concepts were grasped, which were omitted, or if there were any misconceptions.`;

      const response = await callGeminiWithRetry((ai) => ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt,
        config: {
          systemInstruction: "You are the 'Scholar Council Lead Examiner'. Your task is to evaluate and grade written student test answers with academic accuracy.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              score: { type: Type.INTEGER, description: "Awarded score. Must be an integer between 0 and maximum points." },
              feedback: { type: Type.STRING, description: "Detailed critical constructive feedback explaining the grading." }
            },
            required: ["score", "feedback"]
          }
        }
      }));

      const evaluation = cleanAndParseJSON(response.text, {
        score: Math.round((points || 10) * 0.7),
        feedback: "Evaluation completed based on response standard."
      });
      res.json(evaluation);
    } catch (error: any) {
      console.error("AI Grading Error:", error);
      res.status(500).json({ error: error.message || "Failed to evaluate response." });
    }
  });

  // Accompanying Study Cheat Sheet / Study Guide Generator Route
  app.post("/api/test/study-guide", async (req, res) => {
    try {
      const { material, title } = req.body;
      if (!material) {
        return res.status(400).json({ error: "No study material provided." });
      }

      const prompt = `Generate a high-yield study sheet / cheat sheet based on the following academic material.
Topic/Title: ${title || "Dynamic Scholar Study Sheet"}

Your output must be structured beautifully in Markdown format and include:
1. EXECUTIVE SUMMARY: Focus on the high-level thesis.
2. HIGH-YIELD GLOSSARY: Core terms, acronyms, and precise definitions.
3. THEORY & EQUATIONS: Formulas, models, or central rules (if applicable).
4. SCHOLARLY DEEP DIVE: Rigorous breakdown of critical concepts.
5. PRACTICE PROBLEMS OR MNEMONICS: Memory hooks or logic exercises.

Material:
${material}`;

      const response = await callGeminiWithRetry((ai) => ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt,
        config: {
          systemInstruction: "You are the 'Nexus AI Study Architect'. Your job is to transform dense learning materials into beautiful, high-yield structured study reference guides.",
        }
      }));

      res.json({ content: response.text });
    } catch (error: any) {
      console.error("Study Guide Generation Error:", error);
      res.status(500).json({ error: error.message || "Failed to generate study guide." });
    }
  });

  // AI Smart Planner / Schedule Generator Route
  app.post("/api/planner/generate", async (req, res) => {
    try {
      const {
        syllabus,
        syllabusFileData,
        syllabusMimeType,
        material,
        materialFileData,
        materialMimeType,
        courseName,
        duration,
        targetLanguage
      } = req.body;

      if (!syllabus && !material && !syllabusFileData && !materialFileData) {
        return res.status(400).json({ error: "Syllabus or study materials (text or uploaded files) are required to build a smart plan." });
      }

      const langRule = targetLanguage ? `\n\nCRITICAL LANGUAGE REQUIREMENT: Write ALL titles, overviews, topic lists, goal statements, summaries, and module materials exclusively in ${targetLanguage}.` : '';

      const promptText = `You are a master academic curriculum designer. Design a highly cohesive, chronologically sequenced Smart Study Plan.
Course Name: ${courseName || "Academic Study Course"}
Duration / Pacing Target: ${duration || "4 Weeks / Modules"}

${syllabusFileData ? "A syllabus file has been attached as binary/document/image file data." : ""}
Syllabus/Course Outline text:
${syllabus || (syllabusFileData ? "(See attached syllabus file)" : "No structured syllabus provided. Infer logical academic flow based on the study materials.")}

${materialFileData ? "Learning material / textbook / reference file has been attached as binary/document/image file data." : ""}
Available Study Material text:
${material || (materialFileData ? "(See attached study material file)" : "No detailed text materials uploaded. Outline modules with rich study milestones and core concepts based on the syllabus.")}

Analyze the syllabus and study materials (both text and attached files) to break them down into structured study modules/milestones. For each module:
1. Formulate a cohesive title and timing.
2. Extract the exact subtopics covered.
3. List the active learning goals/objectives.
4. Synthesize a dense, high-yield summary of reference concepts, core theories, rules, terms, and definitions specifically corresponding to this module from the provided materials. Store this in the 'moduleMaterial' field so we can instantly generate quizzes for this module.
${langRule}

The response must be perfectly compliant JSON matching the requested schema. Provide rich text details.`;

      const contents: any[] = [];

      if (syllabusFileData) {
        contents.push({
          inlineData: {
            data: syllabusFileData,
            mimeType: syllabusMimeType || 'application/pdf'
          }
        });
      }

      if (materialFileData) {
        contents.push({
          inlineData: {
            data: materialFileData,
            mimeType: materialMimeType || 'application/pdf'
          }
        });
      }

      contents.push(promptText);

      const response = await callGeminiWithRetry((ai) => ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: contents,
        config: {
          systemInstruction: "You are the 'Nexus AI Curriculum Engineer'. Your mission is to ingest syllabi and disorganized learning resources (text, PDFs, images, Word documents, PowerPoint slides, audio, etc.), synthesize a master structured study plan, and extract high-fidelity module-by-module study sheets.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              courseName: { type: Type.STRING },
              overview: { type: Type.STRING, description: "A summary of the course study plan, learning journey, and target milestones" },
              modules: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.STRING },
                    title: { type: Type.STRING },
                    duration: { type: Type.STRING },
                    topics: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING }
                    },
                    goals: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING }
                    },
                    readingSummary: { type: Type.STRING },
                    moduleMaterial: { type: Type.STRING, description: "A high-yield educational guide containing key terms, rules, and concepts specifically extracted for this module's objectives, sufficient for high-quality quiz generation." }
                  },
                  required: ["id", "title", "duration", "topics", "goals", "readingSummary", "moduleMaterial"]
                }
              }
            },
            required: ["courseName", "overview", "modules"]
          }
        }
      }));

      const plannerData = cleanAndParseJSON(response.text, {
        courseName: courseName || "Academic Study Course",
        overview: "Structured study plan generated from provided materials.",
        modules: []
      });
      res.json(plannerData);
    } catch (error: any) {
      console.error("Smart Planner Generation Error:", error);
      res.status(500).json({ error: error.message || "Failed to generate smart study plan." });
    }
  });

  // AI Calendar & Study Schedule Generator Route
  app.post("/api/calendar/generate", async (req, res) => {
    try {
      const {
        courses,
        examDates,
        dailyStudyHours,
        startDate,
        customGoals,
        targetLanguage
      } = req.body;

      if (!courses && !customGoals) {
        return res.status(400).json({ error: "Courses or study goals are required to generate an AI calendar schedule." });
      }

      const langRule = targetLanguage ? `\n\nCRITICAL LANGUAGE MANDATE: Write all event titles, descriptions, categories, and recommendations exclusively in ${targetLanguage}.` : '';

      const prompt = `You are the 'Nexus AI Master Calendar Architect'. Create an optimized, realistic, and chronologically structured AI Study Schedule and Exam Preparation Calendar.

Student Profile & Input:
- Courses/Subjects: ${courses || "General Academic Subjects"}
- Target Exam Dates / Deadlines: ${examDates || "Upcoming academic term"}
- Preferred Daily Study Hours: ${dailyStudyHours || "2 hours per day"}
- Calendar Schedule Start Date: ${startDate || new Date().toISOString().split('T')[0]}
- Special Goals / Requests: ${customGoals || "Balanced progression with active recall revision before exams."}

Requirements:
1. Schedule study sessions, revision checkpoints, mock tests, and exam dates across a 14-day period starting from ${startDate || new Date().toISOString().split('T')[0]}.
2. Generate between 10 to 20 realistic, actionable calendar events distributed logically.
3. For each event, specify:
   - 'date': YYYY-MM-DD format starting from ${startDate || new Date().toISOString().split('T')[0]}
   - 'time': Specific time window (e.g. '09:00 AM - 10:30 AM', '04:00 PM - 05:30 PM')
   - 'title': Concise, clear event title (e.g. 'Calculus - Integration Techniques Review', 'Physics Midterm Exam')
   - 'category': Must be one of: 'Study Session', 'Exam', 'Assignment', 'Revision', 'Quiz'
   - 'priority': Must be one of: 'High', 'Medium', 'Low'
   - 'description': Brief 1-2 sentence actionable overview of what to focus on during this block.
${langRule}

Provide output strictly matching the JSON schema.`;

      const response = await callGeminiWithRetry((ai) => ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt,
        config: {
          systemInstruction: "You are an elite academic time-management algorithm and AI study planner that schedules realistic, spaced-repetition study calendars.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              scheduleTitle: { type: Type.STRING, description: "Captivating title for this AI generated calendar study schedule" },
              summary: { type: Type.STRING, description: "High level overview strategy of the calendar schedule" },
              events: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.STRING },
                    date: { type: Type.STRING, description: "Date in YYYY-MM-DD format" },
                    time: { type: Type.STRING, description: "Time slot like '09:00 AM - 10:30 AM'" },
                    title: { type: Type.STRING },
                    category: { type: Type.STRING, description: "One of 'Study Session', 'Exam', 'Assignment', 'Revision', 'Quiz'" },
                    priority: { type: Type.STRING, description: "One of 'High', 'Medium', 'Low'" },
                    description: { type: Type.STRING }
                  },
                  required: ["id", "date", "time", "title", "category", "priority", "description"]
                }
              }
            },
            required: ["scheduleTitle", "summary", "events"]
          }
        }
      }));

      const calendarData = cleanAndParseJSON(response.text, {
        scheduleTitle: "AI Study Schedule",
        summary: "Study schedule generated across target timeframe.",
        events: []
      });
      res.json(calendarData);
    } catch (error: any) {
      console.error("AI Calendar Generation Error:", error);
      res.status(500).json({ error: error.message || "Failed to generate AI calendar schedule." });
    }
  });

  // Photo Camera Note Scanner (Multimodal OCR & Markdown Extractor)
  app.post("/api/notes/scan-camera", async (req, res) => {
    try {
      const { image, targetLanguage } = req.body;
      if (!image) {
        return res.status(400).json({ error: "Image data is required." });
      }

      let mimeType = "image/jpeg";
      let base64Data = image;

      if (image.startsWith("data:")) {
        const parts = image.split(";base64,");
        mimeType = parts[0].replace("data:", "") || "image/jpeg";
        base64Data = parts[1] || "";
      }

      if (!base64Data) {
        return res.status(400).json({ error: "Invalid image encoding." });
      }

      const langRule = targetLanguage 
        ? `CRITICAL LANGUAGE REQUIREMENT: Translate and output the formatted study notes exclusively in ${targetLanguage}.`
        : "";

      const promptText = `You are an expert Optical Character Recognition (OCR) scanner and Academic Note Synthesizer.
Analyze this photo of handwritten notes, printed study material, whiteboard formulas, or textbook page.

Tasks:
1. Accurately transcribe all handwritten or printed text from the image.
2. Structure and format the transcribed content into clean, elegant Markdown notes.
3. Organize logically using:
   - Level 1 Heading (# Title) for the main topic
   - Level 2 Headings (## Subtopic) for key sub-sections
   - Bulleted or numbered lists for definitions, facts, steps, or formulas
   - **Bold text** for key terminology and technical vocabulary
   - LaTeX or code blocks for equations/code if present
4. If there are drawings, graphs, or diagrams in the photo, add a dedicated "### Diagram & Visual Summary" section describing their key conceptual takeaways.
5. Provide a concise, professional title for these scanned notes.

${langRule}

Provide output strictly matching the JSON schema.`;

      const response = await callGeminiWithRetry((ai) => ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: [
          {
            inlineData: {
              mimeType: mimeType,
              data: base64Data
            }
          },
          {
            text: promptText
          }
        ],
        config: {
          systemInstruction: "You are an AI Camera OCR Note Scanner that converts photo images of handwritten/printed study notes into beautifully structured Markdown notes.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING, description: "Suggested concise title for the scanned notes" },
              content: { type: Type.STRING, description: "Full extracted, cleaned, and formatted Markdown study notes" }
            },
            required: ["title", "content"]
          }
        }
      }));

      const parsed = cleanAndParseJSON(response.text, {
        title: "Scanned Photo Note",
        content: response.text || "# Scanned Note\n\nContent processed from camera photo."
      });
      res.json(parsed);
    } catch (error: any) {
      console.error("Camera OCR Scan Error:", error);
      res.json({
        title: "Photo Note Scan",
        content: `# Photo Note Scan\n\n*Captured on ${new Date().toLocaleDateString()}*\n\n> **AI Processing Notice**: ${error.message || "Unable to extract text automatically."}\n\nYou can edit this note directly or re-scan with a clearer photo.`
      });
    }
  });

  // Feynman Technique Analysis Engine
  app.post("/api/feynman/analyze", async (req, res) => {
    try {
      const { concept, targetAudience, explanation, targetLanguage } = req.body;
      if (!concept || !explanation) {
        return res.status(400).json({ error: "Concept and student explanation are required." });
      }

      const langRule = targetLanguage ? `\n\nCRITICAL LANGUAGE REQUIREMENT: All critiques, suggestions, analogies, and gap analysis must be written exclusively in ${targetLanguage}.` : "";

      const prompt = `You are a world-class cognitive science mentor and expert in the Feynman Technique (learning by simple, clear, first-principles teaching).
The student is practicing explaining a concept without relying on confusing academic jargon or memorized definitions.

Concept: ${concept}
Target Audience: ${targetAudience || "A 12-year-old middle school student"}
Student's Draft Explanation:
"""
${explanation}
"""

Evaluate this explanation with cognitive rigor and precision:
1. 'clarityScore': Integer from 0 to 100 based on plain-language clarity, intuitive flow, and lack of obscure jargon.
2. 'jargonUsed': Array of complex words or buzzwords found in their draft that an everyday learner wouldn't know, along with simpler suggested substitutions.
3. 'knowledgeGaps': Array of conceptual gaps, hand-waving assertions, missing logical premises, or unaddressed 'why' questions.
4. 'intuitiveAnalogy': A vivid, physical real-world analogy that makes the concept click immediately.
5. 'refinedExplanation': A revised version of their explanation that preserves their voice while achieving maximum clarity, simplicity, and conceptual truth.
6. 'criticalFeedback': 2-3 sentences of direct constructive feedback on their mental model.
${langRule}`;

      const response = await callGeminiWithRetry((ai) => ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt,
        config: {
          systemInstruction: "You are the Feynman Cognitive Breakdown Specialist. You evaluate conceptual explanations, eliminate jargon, detect reasoning gaps, and craft intuitive mental models without fluff.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              clarityScore: { type: Type.INTEGER },
              criticalFeedback: { type: Type.STRING },
              jargonUsed: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    jargonTerm: { type: Type.STRING },
                    simplerAlternative: { type: Type.STRING },
                    reason: { type: Type.STRING }
                  },
                  required: ["jargonTerm", "simplerAlternative", "reason"]
                }
              },
              knowledgeGaps: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    gap: { type: Type.STRING },
                    howToFix: { type: Type.STRING }
                  },
                  required: ["gap", "howToFix"]
                }
              },
              intuitiveAnalogy: { type: Type.STRING },
              refinedExplanation: { type: Type.STRING }
            },
            required: ["clarityScore", "criticalFeedback", "jargonUsed", "knowledgeGaps", "intuitiveAnalogy", "refinedExplanation"]
          }
        }
      }));

      const parsed = cleanAndParseJSON(response.text, {
        clarityScore: 75,
        criticalFeedback: "Good initial draft. Focus on clarifying underlying mechanics.",
        jargonUsed: [],
        knowledgeGaps: [],
        intuitiveAnalogy: "Think of this like water flowing through a variable valve.",
        refinedExplanation: explanation
      });
      res.json(parsed);
    } catch (error: any) {
      console.error("Feynman Analysis Error:", error);
      res.status(500).json({ error: error.message || "Failed to analyze Feynman explanation." });
    }
  });

  // STEM Formula Explainer & Derivation Guide
  app.post("/api/stem/explain-formula", async (req, res) => {
    try {
      const { formula, domain, targetLanguage } = req.body;
      if (!formula) {
        return res.status(400).json({ error: "Formula or equation is required." });
      }

      const langRule = targetLanguage ? `\n\nCRITICAL LANGUAGE REQUIREMENT: Write all definitions, derivation notes, and real-world examples in ${targetLanguage}. Keep math notations standard.` : "";

      const prompt = `Analyze this STEM formula or equation:
Formula: ${formula}
Domain / Subject: ${domain || "Physics / Mathematics / Chemistry / Engineering"}

Provide a comprehensive, first-principles academic breakdown:
1. Formal name and academic significance of the equation.
2. Every single variable/symbol, its scientific name, standard SI unit, and physical meaning.
3. Plain-English intuition of what the equation actually asserts about physical reality.
4. Step-by-step conceptual derivation or origin (e.g. from conservation laws, definitions, or geometric calculus).
5. 2-3 real-world engineering or scientific applications.
${langRule}`;

      const response = await callGeminiWithRetry((ai) => ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt,
        config: {
          systemInstruction: "You are an elite STEM mathematician and theoretical physicist explaining formulas from first principles with rigorous variable breakdowns.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              formulaName: { type: Type.STRING },
              latexFormatted: { type: Type.STRING },
              physicalIntuition: { type: Type.STRING },
              variables: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    symbol: { type: Type.STRING },
                    name: { type: Type.STRING },
                    siUnit: { type: Type.STRING },
                    description: { type: Type.STRING }
                  },
                  required: ["symbol", "name", "siUnit", "description"]
                }
              },
              derivationSteps: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    stepNumber: { type: Type.INTEGER },
                    math: { type: Type.STRING },
                    explanation: { type: Type.STRING }
                  },
                  required: ["stepNumber", "math", "explanation"]
                }
              },
              applications: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              }
            },
            required: ["formulaName", "latexFormatted", "physicalIntuition", "variables", "derivationSteps", "applications"]
          }
        }
      }));

      const parsed = cleanAndParseJSON(response.text, {
        formulaName: "STEM Formula",
        latexFormatted: formula,
        physicalIntuition: "Equation relating mathematical and physical quantities.",
        variables: [],
        derivationSteps: [],
        applications: []
      });
      res.json(parsed);
    } catch (error: any) {
      console.error("Formula Explainer Error:", error);
      res.status(500).json({ error: error.message || "Failed to explain formula." });
    }
  });

  // Syllabus Deconstruction & Mastery Audit Generator
  app.post("/api/syllabus/audit", async (req, res) => {
    try {
      const { syllabusText, fileData, mimeType, courseName, targetLanguage } = req.body;
      if (!syllabusText && !fileData) {
        return res.status(400).json({ error: "Syllabus text or file is required." });
      }

      const langRule = targetLanguage ? `\n\nCRITICAL LANGUAGE REQUIREMENT: Write all course, module, and topic names in ${targetLanguage}.` : "";

      const prompt = `You are a master academic curriculum auditor. Deconstruct this course syllabus into a comprehensive Topic Mastery Audit Matrix.
Course: ${courseName || "Academic Curriculum"}

For each topic:
1. 'module': Overarching unit or chapter name.
2. 'topic': Specific conceptual topic or problem type.
3. 'estimatedHours': Realistic estimated hours required to attain deep mastery (integer, e.g. 2, 4, 6).
4. 'weightPercentage': Approximate percentage weight of this topic on a standard comprehensive exam (sum of all topics should equal approx 100).
5. 'coreConcepts': 3-4 key definitions or theorems that must be understood.
6. 'recommendedReviewFrequency': e.g. 'Every 3 days', 'Weekly', 'Bi-weekly'.
${langRule}`;

      let contents: any;
      if (fileData && mimeType) {
        contents = {
          parts: [
            { inlineData: { data: fileData, mimeType: mimeType } },
            { text: prompt }
          ]
        };
      } else {
        contents = `${syllabusText}\n\n${prompt}`;
      }

      const response = await callGeminiWithRetry((ai) => ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: contents,
        config: {
          systemInstruction: "You are an Academic Curriculum Auditor. You extract granular, measurable topic inventories from syllabi for spaced repetition and mastery tracking.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              courseName: { type: Type.STRING },
              totalEstimatedHours: { type: Type.INTEGER },
              topics: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.STRING },
                    module: { type: Type.STRING },
                    topic: { type: Type.STRING },
                    estimatedHours: { type: Type.INTEGER },
                    weightPercentage: { type: Type.INTEGER },
                    coreConcepts: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING }
                    },
                    recommendedReviewFrequency: { type: Type.STRING }
                  },
                  required: ["id", "module", "topic", "estimatedHours", "weightPercentage", "coreConcepts", "recommendedReviewFrequency"]
                }
              }
            },
            required: ["courseName", "totalEstimatedHours", "topics"]
          }
        }
      }));

      const parsed = cleanAndParseJSON(response.text, {
        courseName: courseName || "Course Curriculum",
        totalEstimatedHours: 20,
        topics: []
      });
      res.json(parsed);
    } catch (error: any) {
      console.error("Syllabus Audit Error:", error);
      res.status(500).json({ error: error.message || "Failed to audit syllabus." });
    }
  });

  // Dual-Pane Document & Note Cross-Synthesis Engine
  app.post("/api/dual/synthesize", async (req, res) => {
    try {
      const { sourceText, userNotes, mode = "synthesize", targetLanguage } = req.body;
      if (!sourceText) {
        return res.status(400).json({ error: "Source text is required." });
      }

      const langRule = targetLanguage ? `\n\nCRITICAL LANGUAGE REQUIREMENT: Output exclusively in ${targetLanguage}.` : "";

      let modeInstruction = "";
      if (mode === "compare") {
        modeInstruction = `Compare the student's active notes with the original source text. Identify any missing key concepts, factual discrepancies, or nuances from the source that the student missed in their notes.`;
      } else if (mode === "extract-cues") {
        modeInstruction = `Extract high-yield Cornell Cue questions and atomic flashcard prompts from the source text to append to the student's study sheet.`;
      } else {
        modeInstruction = `Synthesize the selected source text into a dense, academic-grade Cornell summary block ready to be saved into study notes.`;
      }

      const prompt = `You are a Scholarly Note Synthesis Assistant.
[SOURCE TEXT]:
${sourceText}

[STUDENT ACTIVE NOTES / CONTEXT]:
${userNotes || "(No existing notes yet)"}

[TASK]:
${modeInstruction}
${langRule}

Format cleanly in Markdown with bold key terms, clear structure, and academic precision.`;

      const response = await callGeminiWithRetry((ai) => ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt,
        config: {
          systemInstruction: "You are a dual-source academic synthesis engine that cross-references source textbooks with student notes for cognitive precision.",
        }
      }));

      res.json({ synthesis: response.text });
    } catch (error: any) {
      console.error("Dual Synthesis Error:", error);
      res.status(500).json({ error: error.message || "Failed to synthesize content." });
    }
  });

  // Cloud SQL Database Routes
  app.post("/api/db/user", requireAuth, async (req: AuthRequest, res) => {
    try {
      if (!req.user) return res.status(401).json({ error: "Unauthorized" });
      const user = await getOrCreateUser(req.user.uid, req.user.email || "", req.user.name);
      res.json({ user });
    } catch (error: any) {
      console.error("Cloud SQL Sync User Error:", error);
      res.status(500).json({ error: error.message || "Failed to sync user to Cloud SQL." });
    }
  });

  app.get("/api/db/notes", requireAuth, async (req: AuthRequest, res) => {
    try {
      if (!req.user) return res.status(401).json({ error: "Unauthorized" });
      const notesList = await getUserNotes(req.user.uid);
      res.json({ notes: notesList });
    } catch (error: any) {
      console.error("Cloud SQL Fetch Notes Error:", error);
      res.status(500).json({ error: error.message || "Failed to fetch notes from Cloud SQL." });
    }
  });

  app.post("/api/db/notes", requireAuth, async (req: AuthRequest, res) => {
    try {
      if (!req.user) return res.status(401).json({ error: "Unauthorized" });
      const { title, content, summary, category, pinned } = req.body;
      const newNote = await createNote({
        userUid: req.user.uid,
        title: title || "Untitled Note",
        content: content || "",
        summary,
        category,
        pinned,
      });
      res.json({ note: newNote });
    } catch (error: any) {
      console.error("Cloud SQL Create Note Error:", error);
      res.status(500).json({ error: error.message || "Failed to create note in Cloud SQL." });
    }
  });

  app.put("/api/db/notes/:id", requireAuth, async (req: AuthRequest, res) => {
    try {
      if (!req.user) return res.status(401).json({ error: "Unauthorized" });
      const noteId = parseInt(req.params.id, 10);
      if (isNaN(noteId)) return res.status(400).json({ error: "Invalid note ID" });
      const updated = await updateNote(noteId, req.user.uid, req.body);
      res.json({ note: updated });
    } catch (error: any) {
      console.error("Cloud SQL Update Note Error:", error);
      res.status(500).json({ error: error.message || "Failed to update note in Cloud SQL." });
    }
  });

  app.delete("/api/db/notes/:id", requireAuth, async (req: AuthRequest, res) => {
    try {
      if (!req.user) return res.status(401).json({ error: "Unauthorized" });
      const noteId = parseInt(req.params.id, 10);
      if (isNaN(noteId)) return res.status(400).json({ error: "Invalid note ID" });
      const deleted = await deleteNote(noteId, req.user.uid);
      res.json({ note: deleted });
    } catch (error: any) {
      console.error("Cloud SQL Delete Note Error:", error);
      res.status(500).json({ error: error.message || "Failed to delete note from Cloud SQL." });
    }
  });

  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // Explicit SEO and AI Bot endpoints with exact MIME types
  app.get("/robots.txt", (req, res) => {
    res.type("text/plain");
    res.sendFile(path.join(process.cwd(), "public", "robots.txt"));
  });

  app.get("/sitemap.xml", (req, res) => {
    res.type("application/xml");
    res.sendFile(path.join(process.cwd(), "public", "sitemap.xml"));
  });

  app.get("/llms.txt", (req, res) => {
    res.type("text/plain");
    res.sendFile(path.join(process.cwd(), "public", "llms.txt"));
  });

  app.get("/llms-full.txt", (req, res) => {
    res.type("text/plain");
    res.sendFile(path.join(process.cwd(), "public", "llms-full.txt"));
  });

  // Fallback 404 for unhandled API routes so they NEVER fall through to Vite/index.html SPA fallback
  app.all(["/api", "/api/*"], (req, res) => {
    res.setHeader("Content-Type", "application/json");
    res.status(404).json({ error: `API route ${req.method} ${req.originalUrl} not found` });
  });

  app.use("/api", (req, res) => {
    res.setHeader("Content-Type", "application/json");
    res.status(404).json({ error: `API route ${req.method} ${req.originalUrl} not found` });
  });

  // Global Express error handler for API requests
  app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
    if (req.originalUrl && req.originalUrl.startsWith("/api")) {
      console.error("API Route Error:", err);
      return res.status(500).json({ error: err.message || "Internal server error in AI Core" });
    }
    next(err);
  });

  // Serve public static directory (favicon, logo, web manifest)
  app.use(express.static(path.join(process.cwd(), 'public')));

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Nexus Server running on http://localhost:${PORT}`);
  });
}

startServer();
