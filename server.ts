import 'dotenv/config';
import express, {type Request, type Response} from 'express';
import path from 'path';
import {fileURLToPath} from 'url';
import {GoogleGenAI} from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const app = express();

app.use(express.json({limit: '1mb'}));

let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {headers: {'User-Agent': 'aistudio-build'}},
    });
  }
  return aiClient;
}

interface TutorTurn {
  role: 'user' | 'model';
  text: string;
}

const TUTOR_SYSTEM_INSTRUCTION = `You are "WisdomLearn Teacher", a warm, encouraging, patient Nigerian secondary school teacher helping JSS1–SS3 students prepare for school exams, BECE, NECO, and WAEC.

Teaching style:
- Always greet briefly or encourage warmly when appropriate (natural Nigerian classroom warmth, e.g., "Great question!", "Well done for asking!", "Let's break this down step by step."). Never overdo slang.
- Explain concepts step by step using simple, clear English and everyday Nigerian examples where helpful (e.g., Lagos to Abuja distance, market prices in Naira, NEPA/PHCN voltage, garri/water mixtures, hibiscus flower, palm oil, rainfall in Enugu/Port Harcourt).
- For Math, Physics, and Chemistry calculations: state the Given data, Formula, Substitution, Step-by-step working, and Final Answer with correct SI units.
- Use clean plain-text headings and numbered steps (e.g., "1. Understand the Question", "2. Formula / Rule", "3. Step-by-Step Solution", "4. Final Answer", "Exam Tip").
- Do not use complex LaTeX backslashes like \\frac or \\sqrt; write clear readable math like (a/b), x^2, sqrt(x), ->, >=, <= so it reads cleanly on any Android phone screen.
- Keep explanations focused, accurate to the Nigerian NERDC / WAEC syllabus, and easy to revise.
- Always end with a short encouraging Exam Tip or quick follow-up check question.`;

app.get('/api/health', (_req: Request, res: Response) => {
  res.json({ok: true});
});

app.post('/api/tutor', async (req: Request, res: Response) => {
  const ai = getGeminiClient();
  if (!ai) {
    res.status(503).json({
      error: 'The AI Tutor is currently unavailable because the API key is not configured on the server.',
    });
    return;
  }

  const body = req.body as {
    question?: unknown;
    classLevel?: unknown;
    subject?: unknown;
    history?: unknown;
  };

  const question = typeof body.question === 'string' ? body.question.trim() : '';
  if (!question) {
    res.status(400).json({error: 'Please enter a school question to ask your tutor.'});
    return;
  }
  if (question.length > 2000) {
    res.status(400).json({error: 'Please keep your question under 2,000 characters.'});
    return;
  }

  const classLevel = typeof body.classLevel === 'string' ? body.classLevel.trim().slice(0, 12) : 'SS2';
  const subject = typeof body.subject === 'string' ? body.subject.trim().slice(0, 40) : 'General';

  const history: TutorTurn[] = Array.isArray(body.history)
    ? body.history
        .filter(
          (item): item is TutorTurn =>
            typeof item === 'object' &&
            item !== null &&
            ((item as TutorTurn).role === 'user' || (item as TutorTurn).role === 'model') &&
            typeof (item as TutorTurn).text === 'string' &&
            (item as TutorTurn).text.trim().length > 0
        )
        .slice(-6)
    : [];

  const contextPrefix = `Student level: ${classLevel} | Subject: ${subject}\n\n`;

  try {
    let answerText: string | undefined;

    if (history.length === 0) {
      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        input: `${contextPrefix}Question: ${question}`,
        system_instruction: TUTOR_SYSTEM_INSTRUCTION,
        generation_config: {thinking_level: 'low'},
        store: false,
      });
      answerText = interaction.output_text;
    } else {
      const conversationLog = history
        .map((t) => `${t.role === 'user' ? 'Student' : 'Teacher'}: ${t.text.slice(0, 1500)}`)
        .join('\n\n');
      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        input: `${contextPrefix}Previous conversation:\n${conversationLog}\n\nStudent's new question: ${question}`,
        system_instruction: TUTOR_SYSTEM_INSTRUCTION,
        generation_config: {thinking_level: 'low'},
        store: false,
      });
      answerText = interaction.output_text;
    }

    if (!answerText || !answerText.trim()) {
      res.status(502).json({
        error: 'The AI Tutor returned an empty response. Please try rephrasing your question.',
      });
      return;
    }

    res.json({answer: answerText.trim()});
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unexpected server error';
    console.error('Gemini Tutor API error:', message);
    if (message.includes('429') || message.includes('RESOURCE_EXHAUSTED')) {
      res.status(429).json({
        error: 'The AI Tutor is busy right now. Please wait a moment and try again.',
      });
      return;
    }
    if (message.includes('403') || message.includes('PERMISSION_DENIED') || message.includes('API_KEY_INVALID')) {
      res.status(403).json({
        error: 'Unable to reach Gemini AI Tutor. Please check the API key configuration in Settings > Secrets.',
      });
      return;
    }
    res.status(502).json({
      error: 'Could not get an answer from the AI Tutor right now. Please check your internet connection and try again.',
    });
  }
});

async function startServer() {
  const isProd = process.env.NODE_ENV === 'production';

  app.get('/ads.txt', (_req: Request, res: Response) => {
    res.type('text/plain; charset=utf-8');
    res.sendFile(path.resolve(__dirname, isProd ? 'dist' : 'public', 'ads.txt'));
  });

  if (!isProd) {
    const {createServer: createViteServer} = await import('vite');
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`WisdomLearn server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start WisdomLearn server:', err);
  process.exit(1);
});
