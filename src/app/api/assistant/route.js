import { NextResponse } from "next/server";
import { isRateLimited } from "@/lib/rateLimit";
import { siteConfig } from "@/config/site";
import { skillsList } from "@/data/skills";
import { servicesList } from "@/data/services";
import { experienceEntries } from "@/data/experience";

function buildPortfolioContext() {
  const skillsText = skillsList.map((s) => s.name).join(", ");
  const servicesText = servicesList.map((s) => s.title).join(", ");
  const expText = experienceEntries
    .map((e) => `- ${e.title} (${e.organization}, ${e.status}): ${e.description}`)
    .join("\n");

  return `You are the portfolio assistant for ${siteConfig.fullName} (${siteConfig.domain}).
Answer visitor questions concisely, accurately, and politely using ONLY the verified facts below. Never invent projects, internships, certifications, awards, testimonials, or phone numbers.

Profile:
- Name: ${siteConfig.fullName}
- Role: ${siteConfig.role}
- Education: ${siteConfig.education.degree} at ${siteConfig.education.institution}, expected graduation ${siteConfig.education.expectedGraduation}.
- Tagline: ${siteConfig.tagline}
- Availability: ${siteConfig.availability.detail}
- Email: ${siteConfig.contact.email}
- Instagram: @${siteConfig.contact.instagramHandle}

Skills: ${skillsText}

Services offered: ${servicesText}

Experience & Activities:
${expText}`;
}

export async function GET() {
  const configured = Boolean(process.env.GEMINI_API_KEY?.trim());
  return NextResponse.json({ configured });
}

export async function POST(request) {
  const apiKey = process.env.GEMINI_API_KEY?.trim();

  if (!apiKey) {
    return NextResponse.json(
      {
        configured: false,
        reply:
          "The AI portfolio assistant is currently disabled until a server-side GEMINI_API_KEY is configured.",
      },
      { status: 503 }
    );
  }

  if (isRateLimited(request, "assistant", 10, 60 * 1000)) {
    return NextResponse.json(
      { reply: "Too many questions. Please wait a minute and try again." },
      { status: 429 }
    );
  }

  try {
    const body = await request.json();
    const question = String(body?.question || "").trim();

    if (!question || question.length > 500) {
      return NextResponse.json(
        { error: "Please enter a question between 1 and 500 characters." },
        { status: 400 }
      );
    }

    const model = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
      model
    )}:generateContent?key=${encodeURIComponent(apiKey)}`;

    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        system_instruction: {
          parts: [{ text: buildPortfolioContext() }],
        },
        contents: [
          {
            role: "user",
            parts: [{ text: question }],
          },
        ],
        generationConfig: {
          temperature: 0.4,
          maxOutputTokens: 800,
        },
      }),
    });

    if (!res.ok) {
      return NextResponse.json(
        { reply: "The AI service could not respond right now. Please try again later." },
        { status: 502 }
      );
    }

    const data = await res.json();
    const reply =
      data?.candidates?.[0]?.content?.parts
        ?.filter((part) => !part.thought)
        .map((part) => part.text || "")
        .join("")
        .trim() ||
      "I could not generate a response. Feel free to email workwithgurusajjan@gmail.com.";

    return NextResponse.json({ configured: true, reply });
  } catch {
    return NextResponse.json(
      { error: "Unable to process assistant request." },
      { status: 400 }
    );
  }
}
