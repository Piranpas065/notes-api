import bcrypt from "bcrypt";
import { prisma } from "../lib/prisma.js";
import { UnauthorizedError } from "../errors/AppError.js";
import jwt from "jsonwebtoken";
import {
  generateRefreshToken,
  hashRefreshToken,
  REFRESH_TOKEN_MS,
} from "../utils/refreshToken.js";
import type { Role } from "../generated/prisma/client.js";

function createAccessToken(userId: number, role: Role) {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error("JWT_SECRET is missing");

  return jwt.sign({ id: userId, role }, secret, { expiresIn: "15m" });
}

export async function registerUser(data: {
  name: string;
  email: string;
  password: string;
}) {
  const { name, email, password } = data;

  const passwordHash = await bcrypt.hash(password, 12);

  const user = await prisma.user.create({
    data: {
      name,
      email,
      passwordHash,
    },
    select: {
      id: true,
      name: true,
      email: true,
      createdAt: true,
    },
  });

  return user;
}

export async function loginUser(data: { email: string; password: string }) {
  const { email, password } = data;

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    throw new UnauthorizedError("Invalid email or password");
  }

  const isMatch = await bcrypt.compare(password, user.passwordHash);
  if (!isMatch) {
    throw new UnauthorizedError("Invalid email or password");
  }

  const accessToken = createAccessToken(user.id, user.role);

  const refreshToken = generateRefreshToken();

  await prisma.refreshToken.create({
    data: {
      tokenHash: hashRefreshToken(refreshToken),
      userId: user.id,
      expiresAt: new Date(Date.now() + REFRESH_TOKEN_MS),
    },
  });

  return { accessToken, refreshToken };
}

export async function getUserById(id: number) {
  const user = await prisma.user.findUnique({
    where: { id },
    select: {
      id: true,
      name: true,
      email: true,
      createdAt: true,
    },
  });
  return user;
}

export async function rotateRefreshToken(oldToken: string) {
  const tokenHash = hashRefreshToken(oldToken);
  const newToken = generateRefreshToken();

  const { userId, role } = await prisma.$transaction(async (tx) => {
    const stored = await tx.refreshToken.findUnique({
      where: { tokenHash },
      include: { user: { select: { role: true } } },
    });
    if (!stored) throw new UnauthorizedError("Invalid refresh token");
    // pazhasa cancel: innum cancel aagaadha, expire aagaadha token mattum

    const revoked = await tx.refreshToken.updateMany({
      where: { id: stored.id, revokedAt: null, expiresAt: { gt: new Date() } },
      data: { revokedAt: new Date() },
    });
    if (revoked.count !== 1) {
      throw new UnauthorizedError("Invalid refresh token");
    }
    await tx.refreshToken.create({
      data: {
        tokenHash: hashRefreshToken(newToken),
        userId: stored.userId,
        expiresAt: new Date(Date.now() + REFRESH_TOKEN_MS),
      },
    });

    return { userId: stored.userId, role: stored.user.role };
  });

  return { accessToken: createAccessToken(userId, role), refreshToken: newToken };
}

export async function revokeRefreshToken(token: string) {
  await prisma.refreshToken.updateMany({
    where: { tokenHash: hashRefreshToken(token), revokedAt: null },
    data: { revokedAt: new Date() },
  });
}
