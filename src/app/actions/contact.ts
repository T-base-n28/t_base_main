"use server";

import { Resend } from "resend";
import { z } from "zod";

const schema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(200),
  message: z.string().trim().min(1).max(5000),
  // Honeypot: must stay empty. Bots tend to fill every field.
  company: z.string().max(0).optional().or(z.literal("")),
});

export type ContactState = {
  status: "idle" | "success" | "error" | "invalid";
};

export async function sendContact(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const parsed = schema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    message: formData.get("message"),
    company: formData.get("company") ?? "",
  });

  if (!parsed.success) {
    // Honeypot filled or validation failed.
    if (formData.get("company")) {
      // Silently succeed for bots.
      return { status: "success" };
    }
    return { status: "invalid" };
  }

  const { name, email, message } = parsed.data;
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL ?? "tbase.n28@gmail.com";
  const from = process.env.CONTACT_FROM_EMAIL ?? "onboarding@resend.dev";

  if (!apiKey) {
    console.error("RESEND_API_KEY is not set.");
    return { status: "error" };
  }

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to,
      replyTo: email,
      subject: `【T-base】お問い合わせ: ${name}`,
      text: `お名前: ${name}\nメール: ${email}\n\n${message}`,
    });
    if (error) {
      console.error("Resend error:", error);
      return { status: "error" };
    }
    return { status: "success" };
  } catch (err) {
    console.error("Contact send failed:", err);
    return { status: "error" };
  }
}
