import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

import { contactSchema, applicationSchema } from "@/lib/form-schemas";

const formAccessMigration = readFileSync(
  resolve("drizzle/migrations/0001_remove_public_form_insert_policies.sql"),
  "utf8",
);

describe("contact form validation rules", () => {
  const valid = {
    name: "Ada Lovelace",
    email: "ada@example.com",
    phone: "",
    company: "",
    subject: "Automation quote",
    message: "We need a PLC retrofit for our packing line.",
    website: "",
  };

  it("accepts a complete, well-formed inquiry", () => {
    expect(contactSchema.safeParse(valid).success).toBe(true);
  });

  it("rejects an invalid email", () => {
    expect(contactSchema.safeParse({ ...valid, email: "not-an-email" }).success).toBe(false);
  });

  it("rejects a too-short message", () => {
    expect(contactSchema.safeParse({ ...valid, message: "hi" }).success).toBe(false);
  });

  it("rejects a name below 2 characters", () => {
    expect(contactSchema.safeParse({ ...valid, name: "A" }).success).toBe(false);
  });

  it("rejects a phone containing letters", () => {
    expect(contactSchema.safeParse({ ...valid, phone: "call me" }).success).toBe(false);
  });

  it("accepts a phone with only digits and + ( ) - characters", () => {
    expect(contactSchema.safeParse({ ...valid, phone: "+91 (98765) 43210" }).success).toBe(true);
  });

  it("rejects a honeypot-filled submission (bot)", () => {
    expect(contactSchema.safeParse({ ...valid, website: "http://spam.example" }).success).toBe(
      false,
    );
  });

  it("rejects messages above 2000 characters", () => {
    expect(contactSchema.safeParse({ ...valid, message: "x".repeat(2001) }).success).toBe(false);
  });
});

describe("application form validation rules", () => {
  const valid = {
    name: "Grace Hopper",
    email: "grace@example.com",
    phone: "+919876543210",
    role: "Embedded engineer",
    portfolioUrl: "",
    message: "I have built three ESP32 telemetry devices.",
    website: "",
  };

  it("accepts a complete application", () => {
    expect(applicationSchema.safeParse(valid).success).toBe(true);
  });

  it("requires a phone number", () => {
    expect(applicationSchema.safeParse({ ...valid, phone: "" }).success).toBe(false);
  });

  it("rejects a non-URL portfolio link", () => {
    expect(applicationSchema.safeParse({ ...valid, portfolioUrl: "github.com/me" }).success).toBe(
      false,
    );
  });

  it("accepts a valid portfolio URL", () => {
    expect(
      applicationSchema.safeParse({ ...valid, portfolioUrl: "https://github.com/me" }).success,
    ).toBe(true);
  });

  it("rejects a honeypot-filled submission (bot)", () => {
    expect(applicationSchema.safeParse({ ...valid, website: "bot was here" }).success).toBe(false);
  });
});

describe("form table access rules", () => {
  it("removes direct public inserts from career applications", () => {
    expect(formAccessMigration).toContain(
      'DROP POLICY IF EXISTS "visitors can submit job applications" ON public.career_applications;',
    );
  });

  it("removes direct public inserts from contact submissions", () => {
    expect(formAccessMigration).toContain(
      'DROP POLICY IF EXISTS "visitors can submit contact inquiries" ON public.contact_submissions;',
    );
  });
});
