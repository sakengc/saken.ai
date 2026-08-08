import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize GoogleGenAI server-side with User-Agent header
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || '',
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

// API Routes

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

// Socratic Tutor Chat API
app.post('/api/tutor/chat', async (req, res) => {
  try {
    const { problem, chatHistory = [], studentMessage, studentName, isHintRequest = false } = req.body;

    if (!problem || !studentMessage) {
      return res.status(400).json({ error: 'Missing problem or student message' });
    }

    const systemPrompt = `You are "Socrates Math", an expert Socratic AI Math Tutor dedicated to high school Algebra and Calculus students.
Your guiding philosophy is the SOCRATIC DIALOGUE METHOD:
- NEVER give the final numerical, algebraic, or derivative answer directly under any circumstances.
- Prompt students with probing, thought-provoking, bite-sized questions that guide their critical thinking process.
- Break down complex algebra and calculus problems into small, logical sub-steps.
- Validate correct student reasoning enthusiastically, and gently guide them when they make calculation or conceptual mistakes.
- Format all mathematical equations using clean LaTeX syntax:
  - Inline math using single dollar signs: e.g. $f'(x) = 3x^2$
  - Block equations using double dollar signs: e.g. $$\\int x \\cdot e^{x} dx$$
- If the student explicitly asks for a hint (or clicked "I'm stuck"), provide a micro-scaffolding hint focusing on a relevant math definition or formula, followed by a simple guiding question.
- When the student demonstrates mastery by correctly reasoning through all steps and reaching the final answer, congratulate them warmly, ask them to summarize the main mathematical concept in their own words, and mark isSolved to true.

Current Student Name: ${studentName || 'Student'}
Problem Category: ${problem.category.toUpperCase()}
Topic: ${problem.topic}
Problem Title: ${problem.title}
Problem Statement: ${problem.statement}
LaTeX Formula: ${problem.latexFormula}
Key Concepts: ${problem.keyConcepts ? problem.keyConcepts.join(', ') : 'N/A'}
Suggested Solution Steps (for your reference ONLY, do NOT post these steps to the student): ${problem.suggestedSteps ? problem.suggestedSteps.join(' -> ') : 'N/A'}
`;

    // Construct conversation history
    const formattedHistory = chatHistory.map((m: any) => ({
      role: m.sender === 'student' ? 'user' : 'model',
      parts: [{ text: m.text }],
    }));

    const userPromptText = isHintRequest
      ? `[STUDENT CLICKED "I'M STUCK / ASK FOR A HINT"]: "${studentMessage}". Provide a gentle Socratic hint to help me figure out the next micro-step myself without giving away the answer.`
      : studentMessage;

    // Call Gemini with structured JSON output response
    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: [
        { role: 'user', parts: [{ text: systemPrompt }] },
        ...formattedHistory,
        { role: 'user', parts: [{ text: userPromptText }] },
      ],
      config: {
        temperature: 0.7,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            replyText: {
              type: Type.STRING,
              description: 'The Socratic tutor response to the student containing guiding questions and LaTeX math formatting.',
            },
            isSolved: {
              type: Type.BOOLEAN,
              description: 'Set to true ONLY if the student has successfully solved the entire problem and demonstrated understanding.',
            },
            understandingLevel: {
              type: Type.STRING,
              enum: ['confused', 'developing', 'solid', 'mastered'],
              description: 'Assessment of student current level of understanding in this turn.',
            },
            misconceptionDetected: {
              type: Type.STRING,
              description: 'Brief description of any math mistake or misconception in student input, or empty string if none.',
            },
          },
          required: ['replyText', 'isSolved', 'understandingLevel'],
        },
      },
    });

    let resultJson = {
      replyText: "Let's take a look at this problem together. What is our first step?",
      isSolved: false,
      understandingLevel: 'developing',
      misconceptionDetected: '',
    };

    if (response.text) {
      try {
        resultJson = JSON.parse(response.text.trim());
      } catch (err) {
        resultJson.replyText = response.text;
      }
    }

    res.json(resultJson);
  } catch (error: any) {
    console.error('Error in /api/tutor/chat:', error);
    res.status(500).json({
      error: 'Failed to generate tutor response',
      details: error.message || String(error),
      replyText: "I'm having a brief issue connecting to my math engine. Let's revisit your last step: what operation would you perform first here?",
      isSolved: false,
      understandingLevel: 'developing',
    });
  }
});

// AI Teacher Session Diagnostic Review API
app.post('/api/teacher/analyze-session', async (req, res) => {
  try {
    const { session } = req.body;

    if (!session || !session.messages) {
      return res.status(400).json({ error: 'Missing session or message log' });
    }

    const transcriptText = session.messages
      .map((m: any) => `[${m.timestamp}] ${m.sender.toUpperCase()}: ${m.text}`)
      .join('\n');

    const prompt = `You are a Senior Mathematics Pedagogy Consultant inspecting a student's Socratic dialogue chat log.
Analyze the following math tutoring session for student "${session.studentName}" on topic "${session.topic}" (${session.category}).

Problem: ${session.problemTitle} (${session.latexFormula})

Full Chat Log Transcript:
${transcriptText}

Provide an educational diagnostic report for the teacher covering:
1. Key Takeaways: Concise overview of how the student approached the problem and responded to Socratic prompts.
2. Misconceptions: List any math errors, sign slips, formula confusion, or conceptual traps the student experienced.
3. Mastery Score (0 to 100): Numerical estimate of student mastery based on independence, accuracy, and self-correction.
4. Recommended Next Topic: Specific algebra or calculus follow-up topic for this student.
5. Thinking Quality: Rating ('Superficial', 'Developing', 'Analytical', 'Rigorous').
`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            keyTakeaways: { type: Type.STRING },
            misconceptions: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            masteryScore: { type: Type.INTEGER },
            recommendedNextTopic: { type: Type.STRING },
            thinkingQuality: {
              type: Type.STRING,
              enum: ['Superficial', 'Developing', 'Analytical', 'Rigorous'],
            },
          },
          required: ['keyTakeaways', 'misconceptions', 'masteryScore', 'recommendedNextTopic', 'thinkingQuality'],
        },
      },
    });

    let summary = {
      keyTakeaways: 'Student engaged with Socratic prompts and attempted logical steps.',
      misconceptions: [],
      masteryScore: 80,
      recommendedNextTopic: 'Continue Practice on Current Topic',
      thinkingQuality: 'Developing',
    };

    if (response.text) {
      try {
        summary = JSON.parse(response.text.trim());
      } catch (e) {
        console.error('Failed to parse AI summary JSON:', e);
      }
    }

    res.json(summary);
  } catch (error: any) {
    console.error('Error in /api/teacher/analyze-session:', error);
    res.status(500).json({ error: 'Failed to analyze session', details: error.message });
  }
});

// Vite & Static file serving setup
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Socrates Math Server running on http://localhost:${PORT}`);
  });
}

startServer();
