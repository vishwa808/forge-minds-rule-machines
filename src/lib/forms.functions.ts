import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";

import { contactSchema, applicationSchema } from "./form-schemas";
import type { Database } from "@/integrations/supabase/types";

/**
 * Server-side form submission handlers.
 *
 * Each handler:
 *  1. Re-validates the payload with the shared zod schema (the server is the
 *     source of truth — client validation is convenience only).
 *  2. Rejects honeypot-filled submissions silently (spam).
 *  3. Inserts one row through the publishable-key client; RLS on the table
 *     only allows INSERT, never read/update/delete, for anonymous callers.
 *
 * Returns a plain DTO: { ok: true } or { ok: false, error } so the UI can
 * show a useful message without leaking internals.
 */

function createSubmitClient() {
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
  const url = process.env["SUPABASE_URL"];
  if (!key || !url) throw new Error("Backend configuration missing");
  return createClient<Database>(url, key, {
    auth: { persistSession: false, autoRefreshToken: false, storage: undefined },
    // Opaque sb_ keys aren't JWTs; send only apikey, not the default bearer.
    global: {
      fetch: (input, init) => {
        const h = new Headers(init?.headers);
        if (key.startsWith("sb_") && h.get("Authorization") === `Bearer ${key}`)
          h.delete("Authorization");
        h.set("apikey", key);
        return fetch(input, { ...init, headers: h });
      },
    },
  });
}

export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((data) => contactSchema.parse(data))
  .handler(async ({ data }) => {
    if (data.website) return { ok: true as const };
    try {
      const supabase = createSubmitClient();
      const { error } = await supabase.from("contact_submissions").insert({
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
      const supabase = createSubmitClient();
      const { error } = await supabase.from("career_applications").insert({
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
