import { Router } from 'express';
import bcrypt from 'bcryptjs';
import { z } from 'zod';
import { prisma } from '../lib/prisma';
import { signToken, authRequired, AuthRequest } from '../middleware/auth';
import { validate, } from '../middleware/validate';
import { audit } from '../middleware/auth';

const router = Router();

router.post('/login', validate(z.object({ email: z.string().email(), password: z.string().min(1) })), async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await prisma.adminUser.findUnique({ where: { email: email.toLowerCase() } });
    if (!user || !user.isActive || !(await bcrypt.compare(password, user.passwordHash))) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    await prisma.adminUser.update({ where: { id: user.id }, data: { lastLoginAt: new Date() } });
    res.json({ token: signToken(user.id, user.role), user: { id: user.id, name: user.name, email: user.email, role: user.role } });
  } catch (e) { next(e); }
});

router.get('/me', authRequired, async (req: AuthRequest, res, next) => {
  try {
    const user = await prisma.adminUser.findUnique({ where: { id: req.user!.id }, select: { id: true, name: true, email: true, role: true } });
    res.json({ user });
  } catch (e) { next(e); }
});

export const adminUsersRouter = Router();
adminUsersRouter.use(authRequired);

adminUsersRouter.get('/', async (_req, res, next) => {
  try {
    const users = await prisma.adminUser.findMany({ select: { id: true, name: true, email: true, role: true, isActive: true, lastLoginAt: true, createdAt: true } });
    res.json({ users });
  } catch (e) { next(e); }
});

const userSchema = z.object({
  name: z.string().min(1), email: z.string().email(), role: z.enum(['SUPER_ADMIN', 'ADMINISTRATOR', 'CONTENT_EDITOR', 'MEDIA_MANAGER', 'EVENTS_MANAGER']),
  password: z.string().min(8).optional(), isActive: z.boolean().optional(),
});

adminUsersRouter.post('/', validate(userSchema), async (req: AuthRequest, res, next) => {
  try {
    const { password, ...data } = req.body;
    if (!password) return res.status(400).json({ error: 'Password required' });
    const user = await prisma.adminUser.create({
      data: { ...data, email: data.email.toLowerCase(), passwordHash: await bcrypt.hash(password, 10) },
      select: { id: true, name: true, email: true, role: true },
    });
    await audit(req, 'CREATE', 'AdminUser', user.id);
    res.status(201).json({ user });
  } catch (e) { next(e); }
});

adminUsersRouter.put('/:id', validate(userSchema.partial()), async (req: AuthRequest, res, next) => {
  try {
    const { password, ...data } = req.body;
    const update: any = { ...data };
    if (data.email) update.email = data.email.toLowerCase();
    if (password) update.passwordHash = await bcrypt.hash(password, 10);
    const user = await prisma.adminUser.update({ where: { id: req.params.id }, data: update, select: { id: true, name: true, email: true, role: true, isActive: true } });
    await audit(req, 'UPDATE', 'AdminUser', user.id);
    res.json({ user });
  } catch (e) { next(e); }
});

adminUsersRouter.delete('/:id', async (req: AuthRequest, res, next) => {
  try {
    if (req.params.id === req.user!.id) return res.status(400).json({ error: 'Cannot delete your own account' });
    await prisma.adminUser.update({ where: { id: req.params.id }, data: { isActive: false } });
    await audit(req, 'DEACTIVATE', 'AdminUser', req.params.id);
    res.json({ ok: true });
  } catch (e) { next(e); }
});

export const auditRouter = Router();
auditRouter.use(authRequired);
auditRouter.get('/', async (req, res, next) => {
  try {
    const logs = await prisma.auditLog.findMany({
      include: { user: { select: { name: true, email: true } } },
      orderBy: { createdAt: 'desc' }, take: 200,
    });
    res.json({ logs });
  } catch (e) { next(e); }
});

export default router;
