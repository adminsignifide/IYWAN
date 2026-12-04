import { Router } from 'express';
import path from 'path';
import fs from 'fs';
import { z } from 'zod';
import { prisma } from '../lib/prisma';
import { authRequired, audit, AuthRequest } from '../middleware/auth';
import { upload, asyncHandler } from '../middleware/common';
import { validate } from '../middleware/validate';
import { config } from '../config';

const router = Router();
const uploadDir = path.resolve(config.uploadDir);

router.get('/', asyncHandler(async (req, res) => {
  const { folder, search, page = '1', limit = '50' } = req.query as any;
  const where: any = {};
  if (folder) where.folder = folder;
  if (search) where.OR = [{ originalName: { contains: search, mode: 'insensitive' } }, { altText: { contains: search, mode: 'insensitive' } }];
  const [media, total] = await Promise.all([
    prisma.mediaAsset.findMany({ where, orderBy: { createdAt: 'desc' }, skip: (Number(page) - 1) * Number(limit), take: Number(limit) }),
    prisma.mediaAsset.count({ where }),
  ]);
  res.json({ media, total, page: Number(page), pages: Math.ceil(total / Number(limit)) });
}));

router.use(authRequired);

router.post('/', upload.single('file'), asyncHandler(async (req: AuthRequest, res) => {
  if (!req.file) return res.status(400).json({ error: 'No file uploaded' });
  const asset = await prisma.mediaAsset.create({
    data: {
      filename: req.file.filename,
      originalName: req.file.originalname,
      mimeType: req.file.mimetype,
      size: req.file.size,
      url: `/uploads/${req.file.filename}`,
      folder: req.body.folder || 'general',
      altText: req.body.altText,
      title: req.body.title,
      uploadedById: req.user!.id,
    },
  });
  await audit(req, 'UPLOAD', 'MediaAsset', asset.id);
  res.status(201).json({ asset });
}));

const updateSchema = z.object({
  altText: z.string().optional(), title: z.string().optional(), description: z.string().optional(), folder: z.string().optional(),
});

router.put('/:id', validate(updateSchema), asyncHandler(async (req: AuthRequest, res) => {
  const asset = await prisma.mediaAsset.update({ where: { id: req.params.id }, data: req.body });
  res.json({ asset });
}));

router.delete('/:id', asyncHandler(async (req: AuthRequest, res) => {
  const asset = await prisma.mediaAsset.findUnique({ where: { id: req.params.id } });
  if (asset) {
    fs.unlink(path.join(uploadDir, asset.filename), () => {});
    await prisma.mediaAsset.delete({ where: { id: asset.id } });
  }
  await audit(req, 'DELETE', 'MediaAsset', req.params.id);
  res.json({ ok: true });
}));

export default router;
