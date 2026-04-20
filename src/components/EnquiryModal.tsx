"use client";

import { useEffect, useMemo, useState } from "react";

type EnquiryModalProps = {
  open: boolean;
  onClose: () => void;
};

type Step = "details" | "otp" | "done";

function normalizePhone(input: string) {
  const digits = input.replace(/\D/g, "");
  // Accept 10-digit Indian mobile or +91 prefix
  if (digits.length === 10) return digits;
  if (digits.length === 12 && digits.startsWith("91")) return digits.slice(2);
  return digits;
}

export default function EnquiryModal({ open, onClose }: EnquiryModalProps) {
  const [step, setStep] = useState<Step>("details");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");
  const [accepted, setAccepted] = useState(false);

  const [verificationId, setVerificationId] = useState<string | null>(null);
  const [verifiedToken, setVerifiedToken] = useState<string | null>(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [devOtpHint, setDevOtpHint] = useState<string | null>(null);

  const mobileNormalized = useMemo(() => normalizePhone(mobile), [mobile]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose, open]);

  useEffect(() => {
    if (!open) return;
    // Reset on open
    setStep("details");
    setFirstName("");
    setLastName("");
    setMobile("");
    setOtp("");
    setAccepted(false);
    setVerificationId(null);
    setVerifiedToken(null);
    setLoading(false);
    setError(null);
    setDevOtpHint(null);
  }, [open]);

  async function requestOtp() {
    setError(null);
    setLoading(true);
    setDevOtpHint(null);
    try {
      const res = await fetch("/api/enquiry/request-otp", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          firstName: firstName.trim(),
          lastName: lastName.trim(),
          mobile: mobileNormalized,
        }),
      });
      const data = (await res.json()) as
        | { ok: true; verificationId: string; devOtp?: string }
        | { ok: false; error: string };
      if (!res.ok || !data.ok) throw new Error(!data.ok ? data.error : "Failed to send OTP");

      setVerificationId(data.verificationId);
      setDevOtpHint(data.devOtp ?? null);
      setStep("otp");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to send OTP");
    } finally {
      setLoading(false);
    }
  }

  async function verifyOtp() {
    if (!verificationId) return;
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/enquiry/verify-otp", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          verificationId,
          otp: otp.trim(),
        }),
      });
      const data = (await res.json()) as
        | { ok: true; verifiedToken: string }
        | { ok: false; error: string };
      if (!res.ok || !data.ok) throw new Error(!data.ok ? data.error : "OTP verification failed");
      setVerifiedToken(data.verifiedToken);
    } catch (e) {
      setError(e instanceof Error ? e.message : "OTP verification failed");
    } finally {
      setLoading(false);
    }
  }

  async function submit() {
    if (!verifiedToken) return;
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/enquiry/submit", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          firstName: firstName.trim(),
          lastName: lastName.trim(),
          mobile: mobileNormalized,
          acceptedTerms: accepted,
          verifiedToken,
        }),
      });
      const data = (await res.json()) as { ok: true } | { ok: false; error: string };
      if (!res.ok || !data.ok) throw new Error(!data.ok ? data.error : "Submit failed");
      setStep("done");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Submit failed");
    } finally {
      setLoading(false);
    }
  }

  if (!open) return null;

  const canRequestOtp =
    firstName.trim().length >= 2 && lastName.trim().length >= 1 && mobileNormalized.length === 10;
  const canVerifyOtp = otp.trim().length >= 4 && Boolean(verificationId) && !verifiedToken;
  const canSubmit = Boolean(verifiedToken) && accepted && !loading;

  return (
    <div className="fixed inset-0 z-50">
      <button
        type="button"
        aria-label="Close enquiry modal"
        onClick={onClose}
        className="absolute inset-0 bg-black/55 backdrop-blur-sm"
      />

      <div className="relative mx-auto flex min-h-full w-full max-w-xl items-center justify-center p-4">
        <div className="w-full rounded-2xl bg-white p-6 shadow-2xl ring-1 ring-zinc-200 dark:bg-zinc-950 dark:ring-white/10">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-zinc-950 dark:text-zinc-50">Enquire now</p>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                Get a call back from a verified expert.
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl px-3 py-2 text-sm font-semibold text-zinc-700 hover:bg-zinc-100 dark:text-zinc-200 dark:hover:bg-white/10"
            >
              Close
            </button>
          </div>

          {error ? (
            <div className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-700 ring-1 ring-red-200 dark:bg-red-950/30 dark:text-red-200 dark:ring-red-900/40">
              {error}
            </div>
          ) : null}

          {step === "details" ? (
            <div className="mt-6 grid gap-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                    First name
                  </label>
                  <input
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className="mt-1 h-11 w-full rounded-xl bg-white px-3 text-sm text-zinc-900 ring-1 ring-zinc-200 outline-none focus:ring-2 focus:ring-zinc-900/20 dark:bg-zinc-950 dark:text-zinc-50 dark:ring-white/10 dark:focus:ring-white/15"
                    placeholder="First name"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                    Last name
                  </label>
                  <input
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className="mt-1 h-11 w-full rounded-xl bg-white px-3 text-sm text-zinc-900 ring-1 ring-zinc-200 outline-none focus:ring-2 focus:ring-zinc-900/20 dark:bg-zinc-950 dark:text-zinc-50 dark:ring-white/10 dark:focus:ring-white/15"
                    placeholder="Last name"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                  Mobile number
                </label>
                <input
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  inputMode="tel"
                  className="mt-1 h-11 w-full rounded-xl bg-white px-3 text-sm text-zinc-900 ring-1 ring-zinc-200 outline-none focus:ring-2 focus:ring-zinc-900/20 dark:bg-zinc-950 dark:text-zinc-50 dark:ring-white/10 dark:focus:ring-white/15"
                  placeholder="10-digit mobile number"
                />
                <p className="mt-2 text-xs text-zinc-600 dark:text-zinc-400">
                  We’ll send an OTP to verify your number.
                </p>
              </div>

              <button
                type="button"
                disabled={!canRequestOtp || loading}
                onClick={requestOtp}
                className="mt-2 inline-flex h-11 items-center justify-center rounded-xl bg-zinc-950 px-4 text-sm font-semibold text-white transition enabled:hover:bg-zinc-800 disabled:opacity-50 dark:bg-white dark:text-zinc-950 dark:enabled:hover:bg-zinc-200"
              >
                {loading ? "Sending OTP…" : "Send OTP"}
              </button>
            </div>
          ) : null}

          {step === "otp" ? (
            <div className="mt-6 grid gap-4">
              <div className="rounded-xl bg-zinc-50 p-3 text-sm text-zinc-700 ring-1 ring-zinc-200 dark:bg-white/5 dark:text-zinc-200 dark:ring-white/10">
                OTP sent to <span className="font-semibold">+91 {mobileNormalized}</span>
                {devOtpHint ? (
                  <span className="mt-2 block text-xs text-zinc-600 dark:text-zinc-400">
                    Dev OTP (remove before production): <span className="font-semibold">{devOtpHint}</span>
                  </span>
                ) : null}
              </div>

              <div>
                <label className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                  Enter OTP
                </label>
                <input
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  inputMode="numeric"
                  className="mt-1 h-11 w-full rounded-xl bg-white px-3 text-sm text-zinc-900 ring-1 ring-zinc-200 outline-none focus:ring-2 focus:ring-zinc-900/20 dark:bg-zinc-950 dark:text-zinc-50 dark:ring-white/10 dark:focus:ring-white/15"
                  placeholder="Enter OTP"
                />
              </div>

              {!verifiedToken ? (
                <button
                  type="button"
                  disabled={!canVerifyOtp || loading}
                  onClick={verifyOtp}
                  className="inline-flex h-11 items-center justify-center rounded-xl bg-zinc-950 px-4 text-sm font-semibold text-white transition enabled:hover:bg-zinc-800 disabled:opacity-50 dark:bg-white dark:text-zinc-950 dark:enabled:hover:bg-zinc-200"
                >
                  {loading ? "Verifying…" : "Verify OTP"}
                </button>
              ) : (
                <div className="rounded-xl bg-emerald-50 p-3 text-sm text-emerald-800 ring-1 ring-emerald-200 dark:bg-emerald-950/30 dark:text-emerald-200 dark:ring-emerald-900/40">
                  Mobile verified successfully.
                </div>
              )}

              <label className="flex items-start gap-3 rounded-xl bg-white p-3 ring-1 ring-zinc-200 dark:bg-zinc-950 dark:ring-white/10">
                <input
                  type="checkbox"
                  checked={accepted}
                  onChange={(e) => setAccepted(e.target.checked)}
                  className="mt-0.5 h-4 w-4"
                />
                <span className="text-sm text-zinc-700 dark:text-zinc-300">
                  I accept the{" "}
                  <span className="font-semibold">Terms & Conditions</span> (you’ll provide the final text later).
                </span>
              </label>

              <button
                type="button"
                disabled={!canSubmit}
                onClick={submit}
                className="inline-flex h-11 items-center justify-center rounded-xl bg-zinc-950 px-4 text-sm font-semibold text-white transition enabled:hover:bg-zinc-800 disabled:opacity-50 dark:bg-white dark:text-zinc-950 dark:enabled:hover:bg-zinc-200"
              >
                {loading ? "Submitting…" : "Submit enquiry"}
              </button>
            </div>
          ) : null}

          {step === "done" ? (
            <div className="mt-6">
              <div className="rounded-2xl bg-emerald-50 p-4 text-sm text-emerald-900 ring-1 ring-emerald-200 dark:bg-emerald-950/30 dark:text-emerald-200 dark:ring-emerald-900/40">
                Submitted. Our team will contact you shortly.
              </div>
              <button
                type="button"
                onClick={onClose}
                className="mt-4 inline-flex h-11 w-full items-center justify-center rounded-xl bg-zinc-950 px-4 text-sm font-semibold text-white transition hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
              >
                Done
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

