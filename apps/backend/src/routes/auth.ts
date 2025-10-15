import { Router } from 'express';
import { prisma } from '../db/client';
import argon2 from 'argon2';
import { SignJWT } from 'jose';
import { env } from '../config/env';
import { authenticator } from 'otplib';
import { requireAuth } from '../middleware/auth';

const router = Router();

router.post('/register', async (req, res) => {
  const { email, password, firstName, lastName, role } = req.body ?? {};
  if (!email || !password || !firstName || !lastName || !role) {
    return res.status(400).json({ error: 'Missing fields' });
  }
  const passwordHash = await argon2.hash(password);
  try {
    const user = await prisma.user.create({ data: { email, passwordHash, firstName, lastName, role } });
    return res.json({ id: user.id, email: user.email });
  } catch (e: any) {
    return res.status(400).json({ error: 'User exists or invalid role' });
  }
});

router.post('/login', async (req, res) => {
  const { email, password, otp } = req.body ?? {};
  if (!email || !password) return res.status(400).json({ error: 'Missing credentials' });
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) return res.status(401).json({ error: 'Invalid login' });
  const ok = await argon2.verify(user.passwordHash, password);
  if (!ok) return res.status(401).json({ error: 'Invalid login' });
  if (user.twoFAEnabled) {
    if (!otp || !user.twoFASecret || !authenticator.verify({ token: otp, secret: user.twoFASecret })) {
      return res.status(401).json({ error: 'OTP required' });
    }
  }
  const token = await new SignJWT({ sub: user.id, role: user.role })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('8h')
    .sign(new TextEncoder().encode(env.jwtSecret));
  res.json({ token });
});

router.post('/2fa/setup', async (req, res) => {
  const { userId } = req.body ?? {};
  if (!userId) return res.status(400).json({ error: 'Missing userId' });
  const secret = authenticator.generateSecret();
  await prisma.user.update({ where: { id: userId }, data: { twoFASecret: secret, twoFAEnabled: true } });
  const otpauth = authenticator.keyuri('user', 'Clinique des Anges', secret);
  res.json({ secret, otpauth });
});

export default router;

// Current user info
router.get('/me', requireAuth, async (req, res) => {
  const userId = (req as any).user?.sub as string | undefined;
  if (!userId) return res.status(401).json({ error: 'Unauthorized' });
  const user = await prisma.user.findUnique({ where: { id: userId }, select: {
    id: true, email: true, firstName: true, lastName: true, role: true,
  }});
  if (!user) return res.status(404).json({ error: 'Not found' });
  res.json(user);
});
