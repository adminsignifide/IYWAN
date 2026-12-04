import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { z } from 'zod';
import { prisma } from '../lib/prisma';
import { authRequired, audit, AuthRequest } from '../middleware/auth';
import { validate } from '../middleware/validate';
import { asyncHandler } from '../middleware/common';

const router = Router();

const enquiryLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 20, standardHeaders: true, legacyHeaders: false });

const enquirySchema = z.object({
  name: z.string().min(1).max(200),
  email: z.string().email().max(200),
  organisation: z.string().max(200).optional(),
  nature: z.string().max(200).optional(),
  message: z.string().min(10).max(5000),
});

// Public submission
router.post('/', enquiryLimiter, validate(enquirySchema), asyncHandler(async (req, res) => {
  const enquiry = await prisma.contactEnquiry.create({
    data: { ...req.body, ipAddress: req.ip },
  });
  res.status(201).json({ ok: true, id: enquiry.id });
}));

// Admin
router.use(authRequired);

router.get('/', asyncHandler(async (req, res) => {
  const { status, search, page = '1', limit = '20' } = req.query as any;
  const where: any = {};
  if (status) where.status = status;
  if (search) where.OR = [{ name: { contains: search, mode: 'insensitive' } }, { email: { contains: search, mode: 'insensitive' } }, { message: { contains: search, mode: 'insensitive' } }];
  const [enquiries, total] = await Promise.all([
    prisma.contactEnquiry.findMany({ where, orderBy: { createdAt: 'desc' }, skip: (Number(page) - 1) * Number(limit), take: Number(limit) }),
    prisma.contactEnquiry.count({ where }),
  ]);
  res.json({ enquiries, total, page: Number(page), pages: Math.ceil(total / Number(limit)) });
}));

router.get('/stats', asyncHandler(async (_req, res) => {
  const [total, unread] = await Promise.all([
    prisma.contactEnquiry.count(),
    prisma.contactEnquiry.count({ where: { status: 'NEW' } }),
  ]);
  res.json({ total, unread });
}));

router.get('/:id', asyncHandler(async (req, res) => {
  const enquiry = await prisma.contactEnquiry.findUnique({ where: { id: req.params.id } });
  if (!enquiry) return res.status(404).json({ error: 'Not found' });
  res.json({ enquiry });
}));

router.put('/:id', validate(z.object({
  status: z.enum(['NEW', 'READ', 'IN_PROGRESS', 'CLOSED']).optional(), notes: z.string().optional(),
})), asyncHandler(async (req: AuthRequest, res) => {
  const enquiry = await prisma.contactEnquiry.update({ where: { id: req.params.id }, data: req.body });
  await audit(req, 'UPDATE', 'ContactEnquiry', enquiry.id);
  res.json({ enquiry });
}));

router.delete('/:id', asyncHandler(async (req: AuthRequest, res) => {
  await prisma.contactEnquiry.delete({ where: { id: req.params.id } });
  await audit(req, 'DELETE', 'ContactEnquiry', req.params.id);
  res.json({ ok: true });
}));

export default router;
