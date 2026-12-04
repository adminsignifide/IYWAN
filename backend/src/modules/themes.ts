import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '../lib/prisma';
import { authRequired, audit, AuthRequest } from '../middleware/auth';
import { validate } from '../middleware/validate';
import { asyncHandler } from '../middleware/common';

const router = Router();

// Public: active theme
router.get('/active', asyncHandler(async (_req, res) => {
  const theme = await prisma.themeConfiguration.findFirst({ where: { isActive: true } })
    || await prisma.themeConfiguration.findFirst({ where: { isDefault: true } });
  res.json({ theme });
}));

router.get('/', asyncHandler(async (_req, res) => {
  const themes = await prisma.themeConfiguration.findMany({ orderBy: { createdAt: 'asc' } });
  res.json({ themes });
}));

router.use(authRequired);

const themeSchema = z.object({
  name: z.string().min(1), primaryColor: z.string().optional(), secondaryColor: z.string().optional(),
  accentColor: z.string().optional(), goldColor: z.string().optional(), tealColor: z.string().optional(),
  fontFamily: z.string().optional(), darkMode: z.boolean().optional(), borderRadius: z.number().min(0).max(24).optional(),
  headerStyle: z.any().optional(), footerStyle: z.any().optional(), buttonStyle: z.any().optional(),
  isDefault: z.boolean().optional(),
});

router.post('/', validate(themeSchema), asyncHandler(async (req: AuthRequest, res) => {
  const theme = await prisma.themeConfiguration.create({ data: req.body });
  await audit(req, 'CREATE', 'ThemeConfiguration', theme.id);
  res.status(201).json({ theme });
}));

router.put('/:id', validate(themeSchema.partial()), asyncHandler(async (req: AuthRequest, res) => {
  const theme = await prisma.themeConfiguration.update({ where: { id: req.params.id }, data: req.body });
  await audit(req, 'UPDATE', 'ThemeConfiguration', theme.id);
  res.json({ theme });
}));

router.post('/:id/activate', asyncHandler(async (req: AuthRequest, res) => {
  await prisma.themeConfiguration.updateMany({ data: { isActive: false } });
  const theme = await prisma.themeConfiguration.update({ where: { id: req.params.id }, data: { isActive: true } });
  await audit(req, 'ACTIVATE', 'ThemeConfiguration', theme.id);
  res.json({ theme });
}));

export default router;
