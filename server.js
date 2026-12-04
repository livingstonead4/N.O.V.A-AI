import 'dotenv/config';
import express from 'express';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import chatRouter from './routes/chat.js';
import { getConfiguredModel, isGroqConfigured } from './services/groq.js';

const app = express();
const PORT = Number(process.env.PORT || 3000);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const frontendPath = path.resolve(__dirname, '../frontend');

app.disable('x-powered-by');
app.use(helmet({ contentSecurityPolicy: false }));
app.use(express.json({ limit: '32kb' }));

const chatLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 30,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { error: 'Too many requests. Please wait a few minutes before trying again.' },
});

app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    app: 'NOVA',
    phase: 2,
    aiConfigured: isGroqConfigured(),
    model: getConfiguredModel(),
  });
});

app.use('/api/chat', chatLimiter, chatRouter);
app.use(express.static(frontendPath));
app.get('*', (_req, res) => res.sendFile(path.join(frontendPath, 'index.html')));

app.use((error, _req, res, _next) => {
  const status = Number(error.status) || 500;
  if (status >= 500) console.error(`[NOVA] ${error.code || 'SERVER_ERROR'}: ${error.message}`);
  res.status(status).json({
    error: status >= 500 && !error.code ? 'NOVA encountered an unexpected server error.' : error.message,
    code: error.code || 'SERVER_ERROR',
  });
});

app.listen(PORT, '127.0.0.1', () => {
  console.log(`NOVA Phase 2 running at http://127.0.0.1:${PORT}`);
  console.log(`AI provider: ${isGroqConfigured() ? 'configured' : 'not configured (add GROQ_API_KEY to .env)'}`);
});
