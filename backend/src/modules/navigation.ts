import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '../lib/prisma';
import { authRequired, requireRole, audit, AuthRequest } from '../middleware/auth';
import { validate } from '../middleware/validate';
import { asyncHandler } from '../middleware/common';

const router = Router();

// Public
router.get('/', asyncHandler(async (_req, res) => {
  const menus = await prisma.navigationMenu.findMany({
    include: { items: { where: { enabled: true }, orderBy: { order: 'asc' }, include: { children: { where: { enabled: true }, orderBy: { order: 'asc' } } } } },
  });
  res.json({ menus });
}));

// Admin
const itemSchema = z.object({
  label: z.string().min(1), url: z.string().min(1), parentId: z.string().optional(),
  order: z.number().optional(), enabled: z.boolean().optional(),
});

router.use(authRequired);

router.get('/admin/all', asyncHandler(async (_req, res) => {
  const menus = await prisma.navigationMenu.findMany({
    include: { items: { orderBy: { order: 'asc' }, include: { children: { orderBy: { order: 'asc' } } } } },
  });
  res.json({ menus });
}));

router.post('/admin/menus', validate(z.object({ name: z.string().min(1), location: z.string().default('HEADER') })), asyncHandler(async (req: AuthRequest, res) => {
  const menu = await prisma.navigationMenu.create({ data: req.body });
  await audit(req, 'CREATE', 'NavigationMenu', menu.id);
  res.status(201).json({ menu });
}));

router.post('/admin/menus/:menuId/items', validate(itemSchema), asyncHandler(async (req: AuthRequest, res) => {
  const item = await prisma.navigationItem.create({ data: { ...req.body, menuId: req.params.menuId } });
  await audit(req, 'CREATE', 'NavigationItem', item.id);
  res.status(201).json({ item });
}));

router.put('/admin/items/:id', validate(itemSchema.partial()), asyncHandler(async (req: AuthRequest, res) => {
  const item = await prisma.navigationItem.update({ where: { id: req.params.id }, data: req.body });
  await audit(req, 'UPDATE', 'NavigationItem', item.id);
  res.json({ item });
}));

router.delete('/admin/items/:id', asyncHandler(async (req: AuthRequest, res) => {
  await prisma.navigationItem.delete({ where: { id: req.params.id } });
  await audit(req, 'DELETE', 'NavigationItem', req.params.id);
  res.json({ ok: true });
}));

export default router;
