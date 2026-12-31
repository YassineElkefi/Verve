import "server-only";

import {
  createHash,
  randomBytes,
  scrypt,
  timingSafeEqual,
} from "node:crypto";
import { ObjectId, type Document } from "mongodb";
import { cookies } from "next/headers";

import { DEFAULT_PREFERENCES } from "@/features/settings/lib/preferences-validation";
import type { UserPreferences } from "@/features/settings/types/preferences";
import { getDatabase } from "./mongodb";

export {
  validateAuthToken,
  validateCredentials,
  validateEmail,
  validatePassword,
} from "./auth-validation";

const SESSION_COOKIE = "verve-session";
const SESSION_DURATION_MS = 30 * 24 * 60 * 60 * 1000;
const VERIFY_EMAIL_TTL_MS = 24 * 60 * 60 * 1000;
const RESET_PASSWORD_TTL_MS = 60 * 60 * 1000;
const PASSWORD_KEY_LENGTH = 64;
const DUMMY_PASSWORD_HASH = "0".repeat(PASSWORD_KEY_LENGTH * 2);
const DUMMY_PASSWORD_SALT = "0".repeat(32);

export type AuthTokenType = "verify-email" | "reset-password";

interface UserDocument extends Document {
  _id: ObjectId;
  email: string;
  passwordHash: string;
  passwordSalt: string;
  preferences: UserPreferences;
  emailVerifiedAt?: string | null;
  createdAt: string;
}

interface SessionDocument extends Document {
  userId: ObjectId;
  tokenHash: string;
  expiresAt: Date;
}

interface AuthTokenDocument extends Document {
  userId: ObjectId;
  email: string;
  type: AuthTokenType;
  tokenHash: string;
  expiresAt: Date;
  createdAt: string;
}

export interface AuthenticatedUser {
  id: string;
  email: string;
  emailVerified: boolean;
  preferences: UserPreferences;
}

function derivePassword(password: string, salt: string): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    scrypt(password, salt, PASSWORD_KEY_LENGTH, (error, derivedKey) => {
      if (error) reject(error);
      else resolve(derivedKey);
    });
  });
}

export async function createPasswordHash(password: string): Promise<{
  passwordHash: string;
  passwordSalt: string;
}> {
  const passwordSalt = randomBytes(16).toString("hex");
  const passwordHash = (await derivePassword(password, passwordSalt)).toString(
    "hex",
  );
  return { passwordHash, passwordSalt };
}

export async function verifyPassword(
  password: string,
  passwordHash: string,
  passwordSalt: string,
): Promise<boolean> {
  const actual = await derivePassword(password, passwordSalt);
  const expected = Buffer.from(passwordHash, "hex");

  return (
    actual.length === expected.length &&
    timingSafeEqual(actual, expected)
  );
}

function hashSessionToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

function toAuthenticatedUser(user: UserDocument): AuthenticatedUser {
  return {
    id: user._id.toHexString(),
    email: user.email,
    emailVerified: Boolean(user.emailVerifiedAt),
    preferences: user.preferences,
  };
}

export async function createSession(userId: ObjectId): Promise<void> {
  const token = randomBytes(32).toString("base64url");
  const expiresAt = new Date(Date.now() + SESSION_DURATION_MS);
  const database = await getDatabase();

  await database.collection<SessionDocument>("sessions").insertOne({
    userId,
    tokenHash: hashSessionToken(token),
    expiresAt,
  });

  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: expiresAt,
  });
}

export async function getAuthenticatedUser(): Promise<AuthenticatedUser | null> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return null;

  const database = await getDatabase();
  const session = await database
    .collection<SessionDocument>("sessions")
    .findOne({ tokenHash: hashSessionToken(token), expiresAt: { $gt: new Date() } });
  if (!session) return null;

  const user = await database
    .collection<UserDocument>("users")
    .findOne({ _id: session.userId });
  return user ? toAuthenticatedUser(user) : null;
}

export async function removeCurrentSession(): Promise<void> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  cookieStore.delete(SESSION_COOKIE);
  if (token) {
    const database = await getDatabase();
    await database
      .collection<SessionDocument>("sessions")
      .deleteOne({ tokenHash: hashSessionToken(token) });
  }
}

export async function registerUser(
  email: string,
  password: string,
  displayName: string,
): Promise<AuthenticatedUser> {
  const database = await getDatabase();
  const { passwordHash, passwordSalt } = await createPasswordHash(password);
  const preferences = { ...DEFAULT_PREFERENCES, displayName };
  const userId = new ObjectId();
  await database.collection<UserDocument>("users").insertOne({
    _id: userId,
    email,
    passwordHash,
    passwordSalt,
    preferences,
    emailVerifiedAt: null,
    createdAt: new Date().toISOString(),
  });
  const user = {
    id: userId.toHexString(),
    email,
    emailVerified: false,
    preferences,
  };

  await createSession(userId);
  return user;
}

export async function createAuthToken(
  userId: ObjectId,
  email: string,
  type: AuthTokenType,
): Promise<string> {
  const token = randomBytes(32).toString("base64url");
  const ttlMs =
    type === "verify-email" ? VERIFY_EMAIL_TTL_MS : RESET_PASSWORD_TTL_MS;
  const expiresAt = new Date(Date.now() + ttlMs);
  const database = await getDatabase();
  const collection = database.collection<AuthTokenDocument>("auth_tokens");

  await collection.deleteMany({ userId, type });
  await collection.insertOne({
    userId,
    email,
    type,
    tokenHash: hashSessionToken(token),
    expiresAt,
    createdAt: new Date().toISOString(),
  });

  return token;
}

export async function createEmailVerificationTokenForUser(
  userId: string,
  email: string,
): Promise<string> {
  return createAuthToken(new ObjectId(userId), email, "verify-email");
}

export async function verifyEmailWithToken(
  token: string,
): Promise<{ verified: boolean; email?: string }> {
  const database = await getDatabase();
  const tokenDoc = await database
    .collection<AuthTokenDocument>("auth_tokens")
    .findOneAndDelete({
      tokenHash: hashSessionToken(token),
      type: "verify-email",
      expiresAt: { $gt: new Date() },
    });

  if (!tokenDoc) {
    return { verified: false };
  }

  await database.collection<UserDocument>("users").updateOne(
    { _id: tokenDoc.userId },
    { $set: { emailVerifiedAt: new Date().toISOString() } },
  );

  return { verified: true, email: tokenDoc.email };
}

export async function createPasswordResetForEmail(
  email: string,
): Promise<{ token: string; email: string } | null> {
  const database = await getDatabase();
  const user = await database
    .collection<UserDocument>("users")
    .findOne({ email });
  if (!user) {
    return null;
  }

  const token = await createAuthToken(user._id, user.email, "reset-password");
  return { token, email: user.email };
}

export async function resetPasswordWithToken(
  token: string,
  newPassword: string,
): Promise<boolean> {
  const database = await getDatabase();
  const tokenDoc = await database
    .collection<AuthTokenDocument>("auth_tokens")
    .findOneAndDelete({
      tokenHash: hashSessionToken(token),
      type: "reset-password",
      expiresAt: { $gt: new Date() },
    });

  if (!tokenDoc) {
    return false;
  }

  const { passwordHash, passwordSalt } = await createPasswordHash(newPassword);
  const result = await database.collection<UserDocument>("users").updateOne(
    { _id: tokenDoc.userId },
    { $set: { passwordHash, passwordSalt } },
  );
  if (result.matchedCount !== 1) {
    return false;
  }

  await database
    .collection<SessionDocument>("sessions")
    .deleteMany({ userId: tokenDoc.userId });

  return true;
}

export async function authenticateUser(
  email: string,
  password: string,
): Promise<AuthenticatedUser | null> {
  const database = await getDatabase();
  const user = await database
    .collection<UserDocument>("users")
    .findOne({ email });
  const passwordMatches = await verifyPassword(
    password,
    user?.passwordHash ?? DUMMY_PASSWORD_HASH,
    user?.passwordSalt ?? DUMMY_PASSWORD_SALT,
  );
  if (!user || !passwordMatches) {
    return null;
  }

  await createSession(user._id);
  return toAuthenticatedUser(user);
}

export { SESSION_COOKIE };
