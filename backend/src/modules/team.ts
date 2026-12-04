import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '../lib/prisma';
import { authRequired, audit, AuthRequest } from '../middleware/auth';
import { validate } from '../middleware/validate';
import { asyncHandler } from '../middleware/common';

const router = Router();
const memberSchema = z.object({
  name: z.string().min(1), title: z.string().min(1), category: z.string().optional(),
  bio: z.string().optional(), photoId: z.string().optional(), linkedinUrl: z.string().optional(),
  email: z.string().optional(), order: z.number().optional(), isPublished: z.boolean().optional(),
});

// Public
router.get('/', asyncHandler(async (_req, res) => {
  const members = await prisma.teamMember.findMany({
    where: { isPublished: true, deletedAt: null },
    include: { photo: true }, orderBy: { order: 'asc' },
  });
  res.json({ members });
}));

router.get('/:id', asyncHandler(async (req, res) => {
  const member = await prisma.teamMember.findFirst({ where: { id: req.params.id, deletedAt: null }, include: { photo: true } });
  if (!member) return res.status(404).json({ error: 'Not found' });
  res.json({ member });
}));

// Admin
router.use(authRequired);

router.get('/admin/all', asyncHandler(async (_req, res) => {
  const members = await prisma.teamMember.findMany({ where: { deletedAt: null }, include: { photo: true }, orderBy: { order: 'asc' } });
  res.json({ members });
}));

router.post('/', validate(memberSchema), asyncHandler(async (req: AuthRequest, res) => {
  const member = await prisma.teamMember.create({ data: req.body });
  await audit(req, 'CREATE', 'TeamMember', member.id);
  res.status(201).json({ member });
}));

router.put('/:id', validate(memberSchema.partial()), asyncHandler(async (req: AuthRequest, res) => {
  const member = await prisma.teamMember.update({ where: { id: req.params.id }, data: req.body });
  await audit(req, 'UPDATE', 'TeamMember', member.id);
  res.json({ member });
}));

router.delete('/:id', asyncHandler(async (req: AuthRequest, res) => {
  await prisma.teamMember.update({ where: { id: req.params.id }, data: { deletedAt: new Date() } });
  await audit(req, 'DELETE', 'TeamMember', req.params.id);
  res.json({ ok: true });
}));

export default router;
