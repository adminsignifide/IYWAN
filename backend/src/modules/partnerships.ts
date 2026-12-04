import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '../lib/prisma';
import { authRequired, audit, AuthRequest } from '../middleware/auth';
import { validate } from '../middleware/validate';
import { asyncHandler } from '../middleware/common';

const router = Router();
const partnerSchema = z.object({
  name: z.string().min(1), category: z.string().min(1), description: z.string().optional(),
  logoId: z.string().optional(), url: z.string().optional(), order: z.number().optional(), isPublished: z.boolean().optional(),
});

router.get('/', asyncHandler(async (req, res) => {
  const { category } = req.query as any;
  const where: any = { isPublished: true };
  if (category) where.category = category;
  const partners = await prisma.partnership.findMany({ where, orderBy: { order: 'asc' } });
  res.json({ partners });
}));

router.use(authRequired);

router.get('/admin/all', asyncHandler(async (_req, res) => {
  const partners = await prisma.partnership.findMany({ orderBy: [{ category: 'asc' }, { order: 'asc' }] });
  res.json({ partners });
}));

router.post('/', validate(partnerSchema), asyncHandler(async (req: AuthRequest, res) => {
  const partner = await prisma.partnership.create({ data: req.body });
  await audit(req, 'CREATE', 'Partnership', partner.id);
  res.status(201).json({ partner });
}));

router.put('/:id', validate(partnerSchema.partial()), asyncHandler(async (req: AuthRequest, res) => {
  const partner = await prisma.partnership.update({ where: { id: req.params.id }, data: req.body });
  await audit(req, 'UPDATE', 'Partnership', partner.id);
  res.json({ partner });
}));

router.delete('/:id', asyncHandler(async (req: AuthRequest, res) => {
  await prisma.partnership.delete({ where: { id: req.params.id } });
  await audit(req, 'DELETE', 'Partnership', req.params.id);
  res.json({ ok: true });
}));

export default router;
