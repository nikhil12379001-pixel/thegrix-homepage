import { NextResponse } from "next/server";
import { createOtp } from "@/lib/enquiryStore";

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as unknown;
    if (!body || typeof body !== "object") {
      return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
    }

    const { firstName, lastName, mobile } = body as Record<string, unknown>;

    if (typeof firstName !== "string" || firstName.trim().length < 2) {
      return NextResponse.json({ ok: false, error: "Enter a valid first name." }, { status: 400 });
    }
    if (typeof lastName !== "string" || lastName.trim().length < 1) {
      return NextResponse.json({ ok: false, error: "Enter a valid last name." }, { status: 400 });
    }
    if (typeof mobile !== "string" || !/^\d{10}$/.test(mobile)) {
      return NextResponse.json(
        { ok: false, error: "Enter a valid 10-digit mobile number." },
        { status: 400 },
      );
    }

    const { verificationId, otp } = createOtp(mobile);

    // TODO: Integrate SMS provider (Twilio/MSG91/etc.) to deliver OTP.
    // For now, in development we return OTP so you can test end-to-end.
    const isDev = process.env.NODE_ENV !== "production";
    return NextResponse.json(
      { ok: true, verificationId, ...(isDev ? { devOtp: otp } : {}) },
      { status: 200 },
    );
  } catch {
    return NextResponse.json({ ok: false, error: "Failed to send OTP." }, { status: 500 });
  }
}

