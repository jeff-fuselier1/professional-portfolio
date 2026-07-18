/// <reference types="@cloudflare/workers-types" />

interface Env {
  CONTACT_FROM_EMAIL: string;
  CONTACT_TO_EMAIL: string;
  EMAIL: SendEmail;
  TURNSTILE_SECRET_KEY: string;
}

interface TurnstileResult {
  action?: string;
  hostname?: string;
  success: boolean;
}

const json = (body: Record<string, unknown>, status = 200) =>
  Response.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });

const field = (form: FormData, name: string) => {
  const value = form.get(name);
  return typeof value === "string" ? value.trim() : "";
};

const validEmail = (value: string) =>
  value.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  if (!env.TURNSTILE_SECRET_KEY || !env.CONTACT_FROM_EMAIL || !env.CONTACT_TO_EMAIL) {
    return json({ error: "The contact form is not configured yet." }, 503);
  }

  const contentLength = Number(request.headers.get("Content-Length") || "0");
  if (contentLength > 10_000) {
    return json({ error: "The message is too large." }, 413);
  }

  const form = await request.formData();
  const name = field(form, "name");
  const email = field(form, "email");
  const message = field(form, "message");
  const website = field(form, "website");
  const turnstileToken = field(form, "cf-turnstile-response");

  // Silently accept honeypot submissions so bots receive no useful signal.
  if (website) {
    return json({ success: true });
  }

  if (name.length < 2 || name.length > 80) {
    return json({ error: "Please enter your name." }, 400);
  }

  if (!validEmail(email)) {
    return json({ error: "Please enter a valid email address." }, 400);
  }

  if (message.length < 20 || message.length > 3000) {
    return json({ error: "Please enter a message between 20 and 3,000 characters." }, 400);
  }

  if (!turnstileToken) {
    return json({ error: "Please complete the security check." }, 400);
  }

  const verification = new FormData();
  verification.set("secret", env.TURNSTILE_SECRET_KEY);
  verification.set("response", turnstileToken);
  verification.set("remoteip", request.headers.get("CF-Connecting-IP") || "");

  const turnstileResponse = await fetch(
    "https://challenges.cloudflare.com/turnstile/v0/siteverify",
    { method: "POST", body: verification },
  );
  const turnstile = (await turnstileResponse.json()) as TurnstileResult;
  const allowedHostname =
    turnstile.hostname === "jeff-fuselier.com" ||
    turnstile.hostname === "www.jeff-fuselier.com";

  if (!turnstile.success || turnstile.action !== "contact" || !allowedHostname) {
    return json({ error: "The security check failed. Please try again." }, 403);
  }

  const safeName = name.replace(/[\r\n]+/g, " ");
  const submittedAt = new Date().toISOString();

  try {
    await env.EMAIL.send({
      from: { email: env.CONTACT_FROM_EMAIL, name: "Jeff Fuselier Portfolio" },
      to: env.CONTACT_TO_EMAIL,
      subject: `Portfolio message from ${safeName}`,
      replyTo: email,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Submitted: ${submittedAt}`,
        "",
        message,
      ].join("\n"),
    });
  } catch {
    return json({ error: "Your message could not be sent. Please try again later." }, 500);
  }

  return json({ success: true });
};
