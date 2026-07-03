import { createClient } from "npm:@supabase/supabase-js@2";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { z } from "npm:zod@3.23.8";

const BodySchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(255),
  phone: z.string().trim().max(20).optional().or(z.literal("")),
  subject: z.string().trim().min(1).max(120),
  message: z.string().trim().min(5).max(1500),
});

const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
const SERVICE_ROLE = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

const admin = createClient(SUPABASE_URL, SERVICE_ROLE, {
  auth: { persistSession: false },
});

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  if (req.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), {
      status: 405,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return new Response(JSON.stringify({ error: "Invalid JSON" }), {
      status: 400,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  const parsed = BodySchema.safeParse(body);
  if (!parsed.success) {
    return new Response(
      JSON.stringify({ error: parsed.error.flatten().fieldErrors }),
      {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      },
    );
  }

  const { name, email, phone, subject, message } = parsed.data;

  const { data, error } = await admin
    .from("contact_submissions")
    .insert({
      name,
      email,
      phone: phone || null,
      subject,
      message,
    })
    .select("id")
    .single();

  if (error) {
    console.error("[submit-contact] insert failed", error);
    return new Response(JSON.stringify({ error: "Could not save message" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  // Best-effort email notification to the foundation inbox.
  // Requires an email domain + email infrastructure to be set up in the project.
  // If not configured yet, the invoke will fail silently and the submission is still saved.
  try {
    const notifyRes = await admin.functions.invoke("send-transactional-email", {
      body: {
        templateName: "contact-notification",
        recipientEmail: "ihbimissionfoundation@gmail.com",
        idempotencyKey: `contact-notify-${data.id}`,
        templateData: { name, email, phone: phone || "", subject, message },
      },
    });
    if (notifyRes.error) {
      console.warn("[submit-contact] notification email skipped:", notifyRes.error.message);
    }
  } catch (e) {
    console.warn("[submit-contact] notification email threw:", e);
  }

  return new Response(JSON.stringify({ ok: true, id: data.id }), {
    status: 200,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
});
