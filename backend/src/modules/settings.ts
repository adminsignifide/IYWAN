import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '../lib/prisma';
import { authRequired, requireRole, audit, AuthRequest } from '../middleware/auth';
import { validate } from '../middleware/validate';
import { asyncHandler } from '../middleware/common';

const router = Router();

// Public settings (safe keys only)
router.get('/', asyncHandler(async (_req, res) => {
  const settings = await prisma.siteSettings.findMany();
  const safe = settings.filter((s: any) => !s.key.startsWith('admin.'));
  res.json({ settings: Object.fromEntries(safe.map((s: any) => [s.key, s.value])) });
}));

router.get('/key/:key', asyncHandler(async (req, res) => {
  const setting = await prisma.siteSettings.findUnique({ where: { key: req.params.key } });
  res.json({ value: setting?.value ?? null });
}));

// Admin
router.use(authRequired);

router.put('/key/:key', requireRole('SUPER_ADMIN', 'ADMINISTRATOR'), validate(z.object({ value: z.any() })), asyncHandler(async (req: AuthRequest, res) => {
  const setting = await prisma.siteSettings.upsert({
    where: { key: req.params.key },
    update: { value: req.body.value },
    create: { key: req.params.key, value: req.body.value },
  });
  await audit(req, 'UPDATE', 'SiteSettings', setting.key);
  res.json({ setting });
}));

export default router;
