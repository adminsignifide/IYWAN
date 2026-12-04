import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import path from 'path';
import { config } from './config';
import { errorHandler, notFound } from './middleware/common';
import authRouter, { adminUsersRouter, auditRouter } from './modules/auth';
import pagesRouter from './modules/pages';
import navigationRouter from './modules/navigation';
import mediaRouter from './modules/media';
import themesRouter from './modules/themes';
import teamRouter from './modules/team';
import countriesRouter from './modules/countries';
import partnershipsRouter from './modules/partnerships';
import eventsRouter from './modules/events';
import impactRouter from './modules/impact';
import enquiriesRouter from './modules/enquiries';
import settingsRouter from './modules/settings';

export function createApp() {
  const app = express();

  app.set('trust proxy', 1);
  app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
  app.use(cors({ origin: config.clientOrigin, credentials: true }));
  app.use(express.json({ limit: '2mb' }));
  app.use('/uploads', express.static(path.resolve(config.uploadDir), { maxAge: '7d' }));

  const apiLimiter = rateLimit({ windowMs: 60 * 1000, max: 300, standardHeaders: true, legacyHeaders: false });
  app.use('/api', apiLimiter);

  app.get('/api/health', (_req, res) => res.json({ ok: true, service: 'iywan-api' }));

  app.use('/api/auth', authRouter);
  app.use('/api/admin/users', adminUsersRouter);
  app.use('/api/admin/audit-logs', auditRouter);
  app.use('/api/pages', pagesRouter);
  app.use('/api/navigation', navigationRouter);
  app.use('/api/media', mediaRouter);
  app.use('/api/themes', themesRouter);
  app.use('/api/team', teamRouter);
  app.use('/api/countries', countriesRouter);
  app.use('/api/partnerships', partnershipsRouter);
  app.use('/api/events', eventsRouter);
  app.use('/api/impact', impactRouter);
  app.use('/api/enquiries', enquiriesRouter);
  app.use('/api/settings', settingsRouter);

  app.use(notFound);
  app.use(errorHandler);
  return app;
}
