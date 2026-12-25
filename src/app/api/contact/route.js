import { NextResponse } from "next/server";
import { isRateLimited } from "@/lib/rateLimit";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request) {
  if (isRateLimited(request, "contact", 5, 10 * 60 * 1000)) {
    return NextResponse.json(
      { error: "Too many messages. Please try again in a few minutes." },
      { status: 429 }
    );
  }

  try {
    const body = await request.json();
    const name = String(body?.name || "").trim();
    const email = String(body?.email || "").trim();
    const service = String(body?.service || "General Enquiry").trim();
    const message = String(body?.message || "").trim();
    const honeypot = String(body?.companyWebsite || "").trim();

    // Silently ignore spam bots that fill hidden honeypot field
    if (honeypot) {
      return NextResponse.json({ ok: true, mode: "filtered" });
    }

    if (name.length < 2) {
      return NextResponse.json(
        { error: "Please enter your name (at least 2 characters)." },
        { status: 400 }
      );
    }

    if (!EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (message.length < 10) {
      return NextResponse.json(
        { error: "Please write a message of at least 10 characters." },
        { status: 400 }
      );
    }

    // Option A: Web3Forms (free tier, server-side forwarding)
    const web3formsKey = process.env.WEB3FORMS_ACCESS_KEY;
    if (web3formsKey) {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: web3formsKey,
          name,
          email,
          subject: `[gurusajjan.in] ${service} from ${name}`,
          message: `Topic: ${service}\n\n${message}`,
        }),
      });

      if (!res.ok) {
        return NextResponse.json(
          { error: "Email forwarding service returned an error. Use direct email below." },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        mode: "forwarded",
        message: "Thank you! Your message has been delivered to Guru.",
      });
    }

    // Option B: Formspree endpoint
    const formspreeEndpoint = process.env.FORMSPREE_ENDPOINT;
    if (formspreeEndpoint) {
      const res = await fetch(formspreeEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ name, email, service, message }),
      });

      if (!res.ok) {
        return NextResponse.json(
          { error: "Form endpoint returned an error. Use direct email below." },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        mode: "forwarded",
        message: "Thank you! Your message has been delivered to Guru.",
      });
    }

    // Free zero-setup fallback: site still works without any external form service!
    return NextResponse.json({
      ok: true,
      mode: "mailto-fallback",
      message:
        "Your message is ready. Click below to send it from your email app.",
    });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
