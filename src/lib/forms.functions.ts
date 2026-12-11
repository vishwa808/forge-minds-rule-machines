import { createServerFn } from "@tanstack/react-start";

import { contactSchema, applicationSchema } from "./form-schemas";

/**
 * Server-side form submission handlers.
 *
 * Each handler:
 *  1. Re-validates the payload with the shared zod schema (the server is the
 *     source of truth — client validation is convenience only).
 *  2. Rejects honeypot-filled submissions silently (spam).
 *  3. Inserts through the server-only privileged client; direct public table
 *     inserts are denied by RLS.
 *
 * Returns a plain DTO: { ok: true } or { ok: false, error } so the UI can
 * show a useful message without leaking internals.
 */

export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((data) => contactSchema.parse(data))
  .handler(async ({ data }) => {
    if (data.website) return { ok: true as const };
    try {
      const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
      const { error } = await supabaseAdmin.from("contact_submissions").insert({
        name: data.name,
        email: data.email,
        phone: data.phone || null,
        company: data.company || null,
        subject: data.subject,
        message: data.message,
      });
      if (error) {
        console.error("contact_submissions insert failed:", error.message);
        return {
          ok: false as const,
          error: "We couldn't save your message right now. Please try again in a moment.",
        };
      }
      return { ok: true as const };
    } catch (err) {
      console.error("submitContact failed:", err instanceof Error ? err.message : err);
      return { ok: false as const, error: "Something went wrong on our side. Please try again." };
    }
  });

export const submitApplication = createServerFn({ method: "POST" })
  .inputValidator((data) => applicationSchema.parse(data))
  .handler(async ({ data }) => {
    if (data.website) return { ok: true as const };
    try {
      const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
      const { error } = await supabaseAdmin.from("career_applications").insert({
        name: data.name,
        email: data.email,
        phone: data.phone,
        role: data.role,
        portfolio_url: data.portfolioUrl || null,
        message: data.message,
      });
      if (error) {
        console.error("career_applications insert failed:", error.message);
        return {
          ok: false as const,
          error: "We couldn't save your application right now. Please try again in a moment.",
        };
      }
      return { ok: true as const };
    } catch (err) {
      console.error("submitApplication failed:", err instanceof Error ? err.message : err);
      return { ok: false as const, error: "Something went wrong on our side. Please try again." };
    }
  });
