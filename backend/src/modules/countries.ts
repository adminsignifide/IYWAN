import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '../lib/prisma';
import { authRequired, audit, AuthRequest } from '../middleware/auth';
import { validate } from '../middleware/validate';
import { asyncHandler } from '../middleware/common';

const router = Router();
const countrySchema = z.object({
  name: z.string().min(1), slug: z.string().optional(), region: z.string().optional(),
  classification: z.string().optional(), model: z.string().optional(), coverage: z.string().optional(),
  representative: z.string().optional(), description: z.string().optional(), flagImageId: z.string().optional(),
  order: z.number().optional(), isPublished: z.boolean().optional(),
});

router.get('/', asyncHandler(async (_req, res) => {
  const countries = await prisma.country.findMany({ where: { isPublished: true }, orderBy: { order: 'asc' } });
  res.json({ countries });
}));

router.use(authRequired);

router.get('/admin/all', asyncHandler(async (_req, res) => {
  const countries = await prisma.country.findMany({ orderBy: { order: 'asc' } });
  res.json({ countries });
}));

router.post('/', validate(countrySchema), asyncHandler(async (req: AuthRequest, res) => {
  const data = { ...req.body, slug: req.body.slug || req.body.name.toLowerCase().replace(/[^a-z0-9]+/g, '-') };
  const country = await prisma.country.create({ data });
  await audit(req, 'CREATE', 'Country', country.id);
  res.status(201).json({ country });
}));

router.put('/:id', validate(countrySchema.partial()), asyncHandler(async (req: AuthRequest, res) => {
  const country = await prisma.country.update({ where: { id: req.params.id }, data: req.body });
  await audit(req, 'UPDATE', 'Country', country.id);
  res.json({ country });
}));

router.delete('/:id', asyncHandler(async (req: AuthRequest, res) => {
  await prisma.country.delete({ where: { id: req.params.id } });
  await audit(req, 'DELETE', 'Country', req.params.id);
  res.json({ ok: true });
}));

export default router;
