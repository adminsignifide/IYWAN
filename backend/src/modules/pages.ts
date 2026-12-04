import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '../lib/prisma';
import { authRequired, requireRole, audit, AuthRequest } from '../middleware/auth';
import { validate } from '../middleware/validate';
import { asyncHandler } from '../middleware/common';

const router = Router();
const pageInclude = { sections: { orderBy: { order: 'asc' as const } }, seo: true, ogImage: true };

// Public
router.get('/', asyncHandler(async (_req, res) => {
  const pages = await prisma.page.findMany({
    where: { status: 'PUBLISHED', deletedAt: null },
    select: { id: true, title: true, slug: true, description: true, isHomepage: true, seoTitle: true },
    orderBy: { sortOrder: 'asc' },
  });
  res.json({ pages });
}));

router.get('/slug/:slug', asyncHandler(async (req, res) => {
  const page = await prisma.page.findFirst({
    where: { slug: req.params.slug, status: 'PUBLISHED', deletedAt: null },
    include: pageInclude,
  });
  if (!page) return res.status(404).json({ error: 'Page not found' });
  res.json({ page });
}));

// Admin
const pageSchema = z.object({
  title: z.string().min(1), slug: z.string().min(1).regex(/^[a-z0-9-]+$/),
  description: z.string().optional(), content: z.any().optional(), template: z.string().optional(),
  status: z.enum(['DRAFT', 'PUBLISHED', 'ARCHIVED']).optional(),
  seoTitle: z.string().optional(), seoDescription: z.string().optional(), ogImageId: z.string().optional(),
  isHomepage: z.boolean().optional(), sortOrder: z.number().optional(), publishedAt: z.string().optional(),
});

router.use(authRequired);

router.get('/admin/all', requireRole('SUPER_ADMIN', 'ADMINISTRATOR', 'CONTENT_EDITOR'), asyncHandler(async (_req, res) => {
  const pages = await prisma.page.findMany({
    where: { deletedAt: null },
    include: { _count: { select: { sections: true } } },
    orderBy: [{ sortOrder: 'asc' }, { createdAt: 'desc' }],
  });
  res.json({ pages });
}));

router.post('/', requireRole('SUPER_ADMIN', 'ADMINISTRATOR', 'CONTENT_EDITOR'), validate(pageSchema), asyncHandler(async (req: AuthRequest, res) => {
  const { publishedAt, ...data } = req.body;
  const page = await prisma.page.create({
    data: { ...data, publishedAt: publishedAt ? new Date(publishedAt) : data.status === 'PUBLISHED' ? new Date() : null },
  });
  await audit(req, 'CREATE', 'Page', page.id, { slug: page.slug });
  res.status(201).json({ page });
}));

router.get('/:id', requireRole('SUPER_ADMIN', 'ADMINISTRATOR', 'CONTENT_EDITOR'), asyncHandler(async (req, res) => {
  const page = await prisma.page.findUnique({ where: { id: req.params.id }, include: pageInclude });
  if (!page) return res.status(404).json({ error: 'Not found' });
  res.json({ page });
}));

router.put('/:id', requireRole('SUPER_ADMIN', 'ADMINISTRATOR', 'CONTENT_EDITOR'), validate(pageSchema.partial()), asyncHandler(async (req: AuthRequest, res) => {
  const { publishedAt, ...data } = req.body;
  const page = await prisma.page.update({
    where: { id: req.params.id },
    data: { ...data, ...(publishedAt !== undefined ? { publishedAt: publishedAt ? new Date(publishedAt) : null } : {}) },
  });
  await audit(req, 'UPDATE', 'Page', page.id);
  res.json({ page });
}));

router.delete('/:id', requireRole('SUPER_ADMIN', 'ADMINISTRATOR'), asyncHandler(async (req: AuthRequest, res) => {
  await prisma.page.update({ where: { id: req.params.id }, data: { deletedAt: new Date(), status: 'ARCHIVED' } });
  await audit(req, 'DELETE', 'Page', req.params.id);
  res.json({ ok: true });
}));

// Sections
const sectionSchema = z.object({
  type: z.string(), order: z.number().optional(), enabled: z.boolean().optional(), props: z.any().optional(),
});

router.post('/:id/sections', requireRole('SUPER_ADMIN', 'ADMINISTRATOR', 'CONTENT_EDITOR'), validate(sectionSchema), asyncHandler(async (req: AuthRequest, res) => {
  const section = await prisma.pageSection.create({ data: { ...req.body, pageId: req.params.id } });
  await audit(req, 'CREATE', 'PageSection', section.id);
  res.status(201).json({ section });
}));

router.put('/sections/:sectionId', requireRole('SUPER_ADMIN', 'ADMINISTRATOR', 'CONTENT_EDITOR'), validate(sectionSchema.partial()), asyncHandler(async (req: AuthRequest, res) => {
  const section = await prisma.pageSection.update({ where: { id: req.params.sectionId }, data: req.body });
  await audit(req, 'UPDATE', 'PageSection', section.id);
  res.json({ section });
}));

router.delete('/sections/:sectionId', requireRole('SUPER_ADMIN', 'ADMINISTRATOR', 'CONTENT_EDITOR'), asyncHandler(async (req: AuthRequest, res) => {
  await prisma.pageSection.delete({ where: { id: req.params.sectionId } });
  await audit(req, 'DELETE', 'PageSection', req.params.sectionId);
  res.json({ ok: true });
}));

export default router;
