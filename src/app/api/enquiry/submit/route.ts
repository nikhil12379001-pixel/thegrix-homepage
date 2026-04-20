import { NextResponse } from "next/server";
import { appendEnquiryRow } from "@/lib/googleSheets";
import { assertVerifiedToken } from "@/lib/enquiryStore";

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as unknown;
    if (!body || typeof body !== "object") {
      return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
    }

    const { firstName, lastName, mobile, acceptedTerms, verifiedToken } = body as Record<
      string,
      unknown
    >;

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
    if (acceptedTerms !== true) {
      return NextResponse.json(
        { ok: false, error: "Please accept Terms & Conditions." },
        { status: 400 },
      );
    }
    if (typeof verifiedToken !== "string" || verifiedToken.length < 10) {
      return NextResponse.json({ ok: false, error: "Mobile verification required." }, { status: 400 });
    }

    const verified = assertVerifiedToken(verifiedToken);
    if (!verified.ok) {
      return NextResponse.json({ ok: false, error: verified.error }, { status: 400 });
    }
    if (verified.mobile !== mobile) {
      return NextResponse.json({ ok: false, error: "Mobile verification mismatch." }, { status: 400 });
    }

    const now = new Date();
    const ua = req.headers.get("user-agent") ?? "";
    const ip =
      req.headers.get("x-forwarded-for") ??
      req.headers.get("x-real-ip") ??
      req.headers.get("cf-connecting-ip") ??
      "";

    await appendEnquiryRow([
      now.toISOString(),
      firstName.trim(),
      lastName.trim(),
      mobile,
      true,
      ip,
      ua,
    ]);

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Failed to submit enquiry.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}

