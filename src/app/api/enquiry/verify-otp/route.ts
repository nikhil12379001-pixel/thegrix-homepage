import { NextResponse } from "next/server";
import { verifyOtp } from "@/lib/enquiryStore";

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as unknown;
    if (!body || typeof body !== "object") {
      return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
    }

    const { verificationId, otp } = body as Record<string, unknown>;
    if (typeof verificationId !== "string" || verificationId.length < 10) {
      return NextResponse.json({ ok: false, error: "Invalid verification request." }, { status: 400 });
    }
    if (typeof otp !== "string" || !/^\d{4,8}$/.test(otp.trim())) {
      return NextResponse.json({ ok: false, error: "Enter a valid OTP." }, { status: 400 });
    }

    const result = verifyOtp(verificationId, otp.trim());
    if (!result.ok) return NextResponse.json({ ok: false, error: result.error }, { status: 400 });

    return NextResponse.json({ ok: true, verifiedToken: result.verifiedToken }, { status: 200 });
  } catch {
    return NextResponse.json({ ok: false, error: "OTP verification failed." }, { status: 500 });
  }
}

