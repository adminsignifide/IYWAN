import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '../lib/prisma';
import { authRequired, audit, AuthRequest } from '../middleware/auth';
import { validate } from '../middleware/validate';
import { asyncHandler } from '../middleware/common';

const router = Router();
const eventSchema = z.object({
  title: z.string().min(1), slug: z.string().optional(), description: z.string().optional(),
  type: z.string().optional(), date: z.string().optional(), endDate: z.string().optional(),
  location: z.string().optional(), registrationUrl: z.string().optional(),
  status: z.enum(['UPCOMING', 'ONGOING', 'COMPLETED', 'CANCELLED', 'PLANNED']).optional(),
  isFeatured: z.boolean().optional(), coverImageId: z.string().optional(), galleryIds: z.array(z.string()).optional(),
});

router.get('/', asyncHandler(async (_req, res) => {
  const events = await prisma.eventItem.findMany({ orderBy: [{ date: 'asc' }] });
  res.json({ events });
}));

router.get('/featured', asyncHandler(async (_req, res) => {
  const events = await prisma.eventItem.findMany({ where: { isFeatured: true }, orderBy: { date: 'asc' } });
  res.json({ events });
}));

router.use(authRequired);

router.get('/admin/all', asyncHandler(async (_req, res) => {
  const events = await prisma.eventItem.findMany({ orderBy: [{ date: 'asc' }] });
  res.json({ events });
}));

router.post('/', validate(eventSchema), asyncHandler(async (req: AuthRequest, res) => {
  const { slug, date, endDate, ...data } = req.body;
  const event = await prisma.eventItem.create({
    data: {
      ...data,
      slug: slug || `${data.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now().toString(36)}`,
      date: date ? new Date(date) : null, endDate: endDate ? new Date(endDate) : null,
    },
  });
  await audit(req, 'CREATE', 'EventItem', event.id);
  res.status(201).json({ event });
}));

router.put('/:id', validate(eventSchema.partial()), asyncHandler(async (req: AuthRequest, res) => {
  const { date, endDate, ...data } = req.body;
  const event = await prisma.eventItem.update({
    where: { id: req.params.id },
    data: { ...data, ...(date !== undefined ? { date: date ? new Date(date) : null } : {}), ...(endDate !== undefined ? { endDate: endDate ? new Date(endDate) : null } : {}) },
  });
  await audit(req, 'UPDATE', 'EventItem', event.id);
  res.json({ event });
}));

router.delete('/:id', asyncHandler(async (req: AuthRequest, res) => {
  await prisma.eventItem.delete({ where: { id: req.params.id } });
  await audit(req, 'DELETE', 'EventItem', req.params.id);
  res.json({ ok: true });
}));

export default router;
