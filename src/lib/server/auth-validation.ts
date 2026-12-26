export interface ValidCredentials {
  email: string;
  password: string;
  displayName: string;
}

export function validateCredentials(value: unknown): ValidCredentials {
  if (!value || typeof value !== "object") {
    throw new Error("Enter your account details.");
  }

  const candidate = value as Record<string, unknown>;
  const email =
    typeof candidate.email === "string" ? candidate.email.trim().toLowerCase() : "";
  const password =
    typeof candidate.password === "string" ? candidate.password : "";
  const displayName =
    typeof candidate.displayName === "string"
      ? candidate.displayName.trim().slice(0, 30)
      : "";

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
    throw new Error("Enter a valid email address.");
  }
  if (password.length < 12 || password.length > 128) {
    throw new Error("Password must be between 12 and 128 characters.");
  }
  if (candidate.displayName !== undefined && !displayName) {
    throw new Error("Enter a display name.");
  }

  return { email, password, displayName };
}
