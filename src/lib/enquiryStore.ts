type OtpRecord = {
  verificationId: string;
  otp: string;
  mobile: string;
  expiresAt: number;
  verified: boolean;
};

const store = new Map<string, OtpRecord>();

function randomDigits(length: number) {
  let out = "";
  for (let i = 0; i < length; i++) out += Math.floor(Math.random() * 10).toString();
  return out;
}

export function createOtp(mobile: string, ttlMs = 5 * 60 * 1000) {
  const verificationId = crypto.randomUUID();
  const otp = randomDigits(6);
  const record: OtpRecord = {
    verificationId,
    otp,
    mobile,
    expiresAt: Date.now() + ttlMs,
    verified: false,
  };
  store.set(verificationId, record);
  return { verificationId, otp };
}

export function verifyOtp(verificationId: string, otp: string) {
  const rec = store.get(verificationId);
  if (!rec) return { ok: false as const, error: "Invalid verification request." };
  if (Date.now() > rec.expiresAt) {
    store.delete(verificationId);
    return { ok: false as const, error: "OTP expired. Please request a new OTP." };
  }
  if (rec.otp !== otp) return { ok: false as const, error: "Incorrect OTP." };
  rec.verified = true;
  store.set(verificationId, rec);
  const verifiedToken = `${verificationId}.${crypto.randomUUID()}`;
  return { ok: true as const, verifiedToken, mobile: rec.mobile };
}

export function assertVerifiedToken(token: string) {
  const [verificationId] = token.split(".");
  if (!verificationId) return { ok: false as const, error: "Invalid verification token." };
  const rec = store.get(verificationId);
  if (!rec) return { ok: false as const, error: "Invalid verification token." };
  if (Date.now() > rec.expiresAt) {
    store.delete(verificationId);
    return { ok: false as const, error: "Verification expired. Please verify again." };
  }
  if (!rec.verified) return { ok: false as const, error: "Mobile not verified." };
  return { ok: true as const, mobile: rec.mobile, verificationId };
}

