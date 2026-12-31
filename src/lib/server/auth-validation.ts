export interface ValidCredentials {
  email: string;
  password: string;
  displayName: string;
}

export function validateEmail(value: unknown): string {
  const email =
    typeof value === "string" ? value.trim().toLowerCase() : "";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
    throw new Error("Enter a valid email address.");
  }
  return email;
}

export function validatePassword(value: unknown): string {
  const password = typeof value === "string" ? value : "";
  if (password.length < 12 || password.length > 128) {
    throw new Error("Password must be between 12 and 128 characters.");
  }
  return password;
}

export function validateAuthToken(value: unknown): string {
  const token = typeof value === "string" ? value.trim() : "";
  if (!/^[A-Za-z0-9_-]{20,128}$/.test(token)) {
    throw new Error("The link is invalid or has expired.");
  }
  return token;
}

export function validateCredentials(value: unknown): ValidCredentials {
  if (!value || typeof value !== "object") {
    throw new Error("Enter your account details.");
  }

  const candidate = value as Record<string, unknown>;
  const email = validateEmail(candidate.email);
  const password = validatePassword(candidate.password);
  const displayName =
    typeof candidate.displayName === "string"
      ? candidate.displayName.trim().slice(0, 30)
      : "";

  if (candidate.displayName !== undefined && !displayName) {
    throw new Error("Enter a display name.");
  }

  return { email, password, displayName };
}
