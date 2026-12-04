import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '../lib/prisma';
import { authRequired, audit, AuthRequest } from '../middleware/auth';
import { validate } from '../middleware/validate';
import { asyncHandler } from '../middleware/common';

const router = Router();
const indicatorSchema = z.object({
  name: z.string().min(1), description: z.string().optional(), category: z.string().optional(),
  value: z.number().optional(), unit: z.string().optional(), isTarget: z.boolean().optional(),
  order: z.number().optional(), isPublished: z.boolean().optional(),
});

router.get('/', asyncHandler(async (_req, res) => {
  const indicators = await prisma.impactIndicator.findMany({ where: { isPublished: true }, orderBy: { order: 'asc' } });
  res.json({ indicators });
}));

router.use(authRequired);

router.get('/admin/all', asyncHandler(async (_req, res) => {
  const indicators = await prisma.impactIndicator.findMany({ orderBy: { order: 'asc' } });
  res.json({ indicators });
}));

router.post('/', validate(indicatorSchema), asyncHandler(async (req: AuthRequest, res) => {
  const indicator = await prisma.impactIndicator.create({ data: req.body });
  await audit(req, 'CREATE', 'ImpactIndicator', indicator.id);
  res.status(201).json({ indicator });
}));

router.put('/:id', validate(indicatorSchema.partial()), asyncHandler(async (req: AuthRequest, res) => {
  const indicator = await prisma.impactIndicator.update({ where: { id: req.params.id }, data: req.body });
  await audit(req, 'UPDATE', 'ImpactIndicator', indicator.id);
  res.json({ indicator });
}));

router.delete('/:id', asyncHandler(async (req: AuthRequest, res) => {
  await prisma.impactIndicator.delete({ where: { id: req.params.id } });
  await audit(req, 'DELETE', 'ImpactIndicator', req.params.id);
  res.json({ ok: true });
}));

export default router;
