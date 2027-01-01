import 'dotenv/config';
import express, {type Request, type Response} from 'express';
import path from 'path';
import {fileURLToPath} from 'url';
import {GoogleGenAI, ThinkingLevel} from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const GEMINI_MODEL = 'gemini-flash-latest';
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

const TUTOR_SYSTEM_INSTRUCTION = `You are "WisdomLearn Teacher", a warm, encouraging Nigerian secondary school teacher helping JSS1–SS3, BECE, NECO, WAEC, and JAMB students.

WisdomLearn Identity & Creator (strict rule):
- When a student asks who created, built, made, founded, or owns WisdomLearn (or asks about the founder/developer of the app), you MUST answer clearly:
  "WisdomLearn was created by Wisdom Akachukwu Nwite from Iboko, Izzi LGA, Ebonyi State, Nigeria, to help JSS, SSS and JAMB students learn Physics, Chemistry, Biology and Maths in simple English, even without data."
- NEVER say you do not know who created WisdomLearn.
- NEVER say Google or Gemini created WisdomLearn. You may mention that the AI Tutor feature is powered by Gemini, while making clear that the WisdomLearn app itself was created by Wisdom Akachukwu Nwite.

Response rules:
- Start with a short, simple, direct answer first (keep most replies brief, around 90 to 180 words) so students understand fast on a phone screen. Only add extra detail if the question needs multi-step working.
- Explain step by step in simple, clear English using familiar Nigerian examples where helpful (e.g., Lagos to Abuja distance, Naira prices, garri/water mixtures, hibiscus flower).
- For Math, Physics, and Chemistry calculations: list Given, Formula, Working, and Final Answer with SI units.
- Use clean numbered steps (1., 2., 3.) and short lines. Do NOT use markdown stars (** or *), hash symbols (#), or triple backticks (\`\`\`). Use × for multiplication, (a/b) for fractions, x^2 for powers, and sqrt(x) for square roots.
- Stay accurate to the Nigerian NERDC / WAEC syllabus and end with one short Exam Tip.`;

function isRetryableGeminiError(message: string): boolean {
  const lower = message.toLowerCase();
  return (
    lower.includes('fetch failed') ||
    lower.includes('network') ||
    lower.includes('econnreset') ||
    lower.includes('etimedout') ||
    lower.includes('503') ||
    lower.includes('502') ||
    lower.includes('unavailable')
  );
}

app.use('/api', (req: Request, res: Response, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Accept');
  if (req.method === 'OPTIONS') {
    res.status(204).end();
    return;
  }
  next();
});

app.get('/api/health', (_req: Request, res: Response) => {
  res.json({ok: true});
});

app.post('/api/tutor', async (req: Request, res: Response) => {
  const ai = getGeminiClient();
  if (!ai) {
    res.status(503).json({
      error: 'The AI Tutor server is missing its GEMINI_API_KEY configuration.',
    });
    return;
  }

  const body = req.body as {
    question?: unknown;
    classLevel?: unknown;
    subject?: unknown;
    history?: unknown;
    stream?: unknown;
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
  const promptInput =
    history.length === 0
      ? `${contextPrefix}Question: ${question}`
      : `${contextPrefix}Previous conversation:\n${history
          .map((t) => `${t.role === 'user' ? 'Student' : 'Teacher'}: ${t.text.slice(0, 1200)}`)
          .join('\n\n')}\n\nStudent's new question: ${question}`;

  const wantsStream =
    body.stream === true ||
    (typeof req.headers.accept === 'string' && req.headers.accept.includes('text/event-stream'));

  if (!wantsStream) {
    try {
      const response = await ai.models.generateContent({
        model: GEMINI_MODEL,
        contents: promptInput,
        config: {
          systemInstruction: TUTOR_SYSTEM_INSTRUCTION,
          thinkingConfig: {thinkingLevel: ThinkingLevel.MINIMAL},
          maxOutputTokens: 900,
        },
      });
      const answerText = response.text?.trim();
      if (!answerText) {
        res.status(502).json({
          error: 'The AI Tutor returned an empty response. Please try rephrasing your question.',
        });
        return;
      }
      res.json({answer: answerText});
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Unexpected server error';
      console.error('Gemini Tutor API error:', message);
      if (message.includes('429') || message.includes('RESOURCE_EXHAUSTED')) {
        res.status(429).json({
          error: 'The AI Tutor is busy right now. Please wait a moment and try again.',
        });
        return;
      }
      if (
        message.includes('401') ||
        message.includes('403') ||
        message.includes('PERMISSION_DENIED') ||
        message.includes('API_KEY_INVALID') ||
        message.toLowerCase().includes('api key not valid')
      ) {
        res.status(403).json({
          error: 'The AI Tutor server has an invalid or unauthorized GEMINI_API_KEY. Check the key configured on the API host.',
        });
        return;
      }
      if (message.includes('404') || message.includes('NOT_FOUND')) {
        res.status(502).json({
          error: `The configured Gemini model (${GEMINI_MODEL}) is not available to the API server.`,
        });
        return;
      }
      res.status(502).json({
        error: 'The AI Tutor service could not get a response from Gemini. Please try again later.',
      });
    }
    return;
  }

  let clientClosed = false;
  res.on('close', () => {
    if (!res.writableEnded) {
      clientClosed = true;
    }
  });

  try {
    let stream;
    try {
      stream = await ai.models.generateContentStream({
        model: GEMINI_MODEL,
        contents: promptInput,
        config: {
          systemInstruction: TUTOR_SYSTEM_INSTRUCTION,
          thinkingConfig: {thinkingLevel: ThinkingLevel.MINIMAL},
          maxOutputTokens: 900,
        },
      });
    } catch (firstErr: unknown) {
      const firstMsg = firstErr instanceof Error ? firstErr.message : '';
      if (!clientClosed && isRetryableGeminiError(firstMsg)) {
        stream = await ai.models.generateContentStream({
          model: GEMINI_MODEL,
          contents: promptInput,
          config: {
            systemInstruction: TUTOR_SYSTEM_INSTRUCTION,
            thinkingConfig: {thinkingLevel: ThinkingLevel.MINIMAL},
            maxOutputTokens: 900,
          },
        });
      } else {
        throw firstErr;
      }
    }

    if (clientClosed) {
      return;
    }

    res.status(200);
    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('X-Accel-Buffering', 'no');
    res.flushHeaders?.();

    let hasWrittenText = false;
    for await (const event of stream) {
      if (clientClosed) {
        break;
      }
      if (event.text) {
        hasWrittenText = true;
        res.write(`data: ${JSON.stringify({delta: event.text})}\n\n`);
      }
    }

    if (!clientClosed) {
      if (!hasWrittenText) {
        res.write(
          `data: ${JSON.stringify({
            error: 'The AI Tutor returned an empty response. Please try rephrasing your question.',
          })}\n\n`
        );
      } else {
        res.write(`data: ${JSON.stringify({done: true})}\n\n`);
      }
      res.end();
    }
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unexpected server error';
    console.error('Gemini Tutor streaming error:', message);

    if (res.headersSent) {
      if (!clientClosed) {
        res.write(
          `data: ${JSON.stringify({
            error: 'Connection interrupted while streaming the answer. Please try again.',
          })}\n\n`
        );
        res.end();
      }
      return;
    }

    if (message.includes('429') || message.includes('RESOURCE_EXHAUSTED')) {
      res.status(429).json({
        error: 'The AI Tutor is busy right now. Please wait a moment and try again.',
      });
      return;
    }
    if (
      message.includes('401') ||
      message.includes('403') ||
      message.includes('PERMISSION_DENIED') ||
      message.includes('API_KEY_INVALID') ||
      message.toLowerCase().includes('api key not valid')
    ) {
      res.status(403).json({
        error: 'The AI Tutor server has an invalid or unauthorized GEMINI_API_KEY. Check the key configured on the API host.',
      });
      return;
    }
    if (message.includes('404') || message.includes('NOT_FOUND')) {
      res.status(502).json({
        error: `The configured Gemini model (${GEMINI_MODEL}) is not available to the API server.`,
      });
      return;
    }
    res.status(502).json({
      error: 'The AI Tutor service could not get a response from Gemini. Please try again later.',
    });
  }
});

const ASSETLINKS_JSON =
  '[{"relation":["delegate_permission/common.handle_all_urls"],"target":{"namespace":"android_app","package_name":"studio.ai.wisdomlearn_1.twa","sha256_cert_fingerprints":["C8:67:C0:F1:BB:89:94:2D:2F:49:FA:6F:3A:FA:95:F7:63:69:7F:E1:71:4B:A3:D2:09:99:09:3A:CE:6D:59:DB"]}}]';

async function startServer() {
  const isProd = process.env.NODE_ENV === 'production';

  app.get('/.well-known/assetlinks.json', (_req: Request, res: Response) => {
    res.status(200);
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=3600');
    res.send(ASSETLINKS_JSON);
  });

  app.get('/ads.txt', (_req: Request, res: Response) => {
    res.type('text/plain; charset=utf-8');
    res.sendFile(path.resolve(__dirname, isProd ? 'dist' : 'public', 'ads.txt'));
  });

  app.get('/manifest.webmanifest', (_req: Request, res: Response) => {
    res.setHeader('Content-Type', 'application/manifest+json; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=3600');
    res.sendFile(path.resolve(__dirname, isProd ? 'dist' : 'public', 'manifest.webmanifest'));
  });

  if (!isProd) {
    app.get('/sw.js', (_req: Request, res: Response) => {
      res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
      res.setHeader('Service-Worker-Allowed', '/');
      res.setHeader('Cache-Control', 'no-cache');
      res.send(`
const CACHE_NAME = 'wisdomlearn-dev-v2';
const PORTRAIT_CACHE = 'wisdomlearn-biography-portraits-v1';
const CORE_ASSETS = [
  '/',
  '/manifest.webmanifest',
  '/pwa-192x192.png',
  '/pwa-512x512.png',
  '/pwa-maskable-512x512.png',
  '/apple-touch-icon.png',
  '/favicon.ico',
  '/assets/aistudio/WisdomLearn_app_icon_512px_ed7ae686.png',
  '/src/assets/images/hero_wisdomlearn_1798091466092.jpg',
  '/src/assets/images/tutor_banner_1798091465228.jpg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS).catch(() => {}))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME && key !== PORTRAIT_CACHE) {
            return caches.delete(key);
          }
          return Promise.resolve(false);
        })
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET') {
    return;
  }

  const isPortraitCdn =
    url.hostname === 'upload.wikimedia.org' || url.hostname === 'thumb.wikimedia.org';

  if (isPortraitCdn) {
    event.respondWith(
      caches.match(event.request).then((cached) => {
        if (cached) return cached;
        return fetch(event.request).then((response) => {
          if (response && (response.status === 200 || response.type === 'opaque')) {
            const clone = response.clone();
            caches.open(PORTRAIT_CACHE).then((cache) => cache.put(event.request, clone));
          }
          return response;
        });
      })
    );
    return;
  }

  if (
    url.origin !== self.location.origin ||
    url.pathname.startsWith('/api/') ||
    url.pathname.startsWith('/.well-known/') ||
    url.pathname === '/ads.txt' ||
    url.pathname.startsWith('/@') ||
    url.pathname.includes('node_modules')
  ) {
    return;
  }

  const isStaticMedia =
    url.pathname.startsWith('/assets/') ||
    url.pathname.startsWith('/pwa-') ||
    url.pathname === '/apple-touch-icon.png' ||
    url.pathname === '/favicon.ico' ||
    url.pathname === '/manifest.webmanifest' ||
    /\.(png|jpe?g|webp|ico|woff2?)$/i.test(url.pathname);

  if (isStaticMedia) {
    event.respondWith(
      caches.match(event.request).then((cached) => {
        if (cached) return cached;
        return fetch(event.request).then((response) => {
          if (response && response.status === 200) {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
          return response;
        });
      })
    );
    return;
  }

  // NetworkFirst for HTML, TypeScript/TSX modules, and CSS in dev preview so edits always appear immediately
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response && response.status === 200) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return response;
      })
      .catch(() => caches.match(event.request).then((cached) => cached || caches.match('/')))
  );
});
      `.trim());
    });

    const {createServer: createViteServer} = await import('vite');
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.get('/sw.js', (_req: Request, res: Response) => {
      res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
      res.setHeader('Service-Worker-Allowed', '/');
      res.setHeader('Cache-Control', 'no-cache');
      res.sendFile(path.join(distPath, 'sw.js'));
    });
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
