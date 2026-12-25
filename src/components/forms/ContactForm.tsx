import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, Send } from "lucide-react";

import { submitContact } from "@/lib/forms.functions";
import { contactSchema, type ContactInput } from "@/lib/form-schemas";
import { useServerFn } from "@tanstack/react-start";

function FieldError({ message }: { message?: string | undefined }) {
  if (!message) return null;
  return (
    <p
      role="alert"
      className="field-error-enter mt-1.5 text-xs text-destructive-foreground/90"
      style={{ color: "oklch(0.75 0.14 25)" }}
    >
      {message}
    </p>
  );
}

const inputCls =
  "min-h-12 w-full rounded-lg border border-input bg-background/60 px-4 text-sm text-foreground placeholder:text-muted-foreground transition-colors focus:border-primary/60 focus:outline-none focus:ring-2 focus:ring-ring/40";

export function ContactForm({ defaultSubject = "" }: { defaultSubject?: string }) {
  const submitFn = useServerFn(submitContact);
  const [serverError, setServerError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      company: "",
      subject: defaultSubject,
      message: "",
      website: "",
    },
  });

  useEffect(() => {
    if (defaultSubject) {
      setValue("subject", defaultSubject);
    }
  }, [defaultSubject, setValue]);

  const onSubmit = handleSubmit(async (values) => {
    setServerError(null);
    try {
      const result = await submitFn({ data: values });
      if (result.ok) {
        setSuccess(true);
        reset({ ...values, name: "", email: "", phone: "", company: "", subject: "", message: "" });
      } else {
        setServerError(result.error);
      }
    } catch (err) {
      // Zod parse failures surface here; show a generic but actionable message.
      if (err instanceof Error && err.name === "ZodError") {
        setServerError("Please check the highlighted fields and try again.");
      } else {
        setServerError("We couldn't send your message. Please try again in a moment.");
      }
    }
  });

  if (success) {
    return (
      <div
        className="surface-card glow-emerald flex flex-col items-center p-10 text-center"
        role="status"
      >
        <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-primary/15 text-primary">
          <CheckCircle2 className="h-7 w-7" aria-hidden />
        </span>
        <h3 className="font-display mt-5 text-xl font-bold text-foreground">Message received</h3>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
          Thank you — your inquiry is saved and will be read by our team. We'll get back to you at
          the email address you provided.
        </p>
        <button
          type="button"
          onClick={() => setSuccess(false)}
          className="mt-6 min-h-11 rounded-lg border border-primary/35 bg-primary/5 px-5 text-sm font-semibold text-primary transition-colors hover:bg-primary/12"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="surface-card space-y-5 p-6 sm:p-8"
      aria-label="Contact form"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-1.5 block text-sm font-medium text-foreground"
          >
            Name{" "}
            <span aria-hidden className="text-primary">
              *
            </span>
          </label>
          <input
            id="contact-name"
            {...register("name")}
            autoComplete="name"
            placeholder="Your full name"
            aria-invalid={!!errors.name}
            className={inputCls}
          />
          <FieldError message={errors.name?.message} />
        </div>
        <div>
          <label
            htmlFor="contact-email"
            className="mb-1.5 block text-sm font-medium text-foreground"
          >
            Email{" "}
            <span aria-hidden className="text-primary">
              *
            </span>
          </label>
          <input
            id="contact-email"
            type="email"
            {...register("email")}
            autoComplete="email"
            placeholder="you@example.com"
            aria-invalid={!!errors.email}
            className={inputCls}
          />
          <FieldError message={errors.email?.message} />
        </div>
        <div>
          <label
            htmlFor="contact-phone"
            className="mb-1.5 block text-sm font-medium text-foreground"
          >
            Phone <span className="text-muted-foreground">(optional)</span>
          </label>
          <input
            id="contact-phone"
            type="tel"
            {...register("phone")}
            autoComplete="tel"
            placeholder="+91 98765 43210"
            aria-invalid={!!errors.phone}
            className={inputCls}
          />
          <FieldError message={errors.phone?.message} />
        </div>
        <div>
          <label
            htmlFor="contact-company"
            className="mb-1.5 block text-sm font-medium text-foreground"
          >
            Company / College <span className="text-muted-foreground">(optional)</span>
          </label>
          <input
            id="contact-company"
            {...register("company")}
            autoComplete="organization"
            placeholder="Organisation name"
            aria-invalid={!!errors.company}
            className={inputCls}
          />
          <FieldError message={errors.company?.message} />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-subject"
          className="mb-1.5 block text-sm font-medium text-foreground"
        >
          Subject{" "}
          <span aria-hidden className="text-primary">
            *
          </span>
        </label>
        <input
          id="contact-subject"
          {...register("subject")}
          placeholder="What is this about?"
          aria-invalid={!!errors.subject}
          className={inputCls}
        />
        <FieldError message={errors.subject?.message} />
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="mb-1.5 block text-sm font-medium text-foreground"
        >
          Message{" "}
          <span aria-hidden className="text-primary">
            *
          </span>
        </label>
        <textarea
          id="contact-message"
          rows={5}
          {...register("message")}
          placeholder="Describe your machine, product idea, project or training need…"
          aria-invalid={!!errors.message}
          className={`${inputCls} h-auto resize-y py-3`}
        />
        <FieldError message={errors.message?.message} />
      </div>

      {/* Honeypot — hidden from humans, catches bots */}
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <label htmlFor="contact-website">Leave this field empty</label>
        <input
          id="contact-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      {serverError && (
        <p
          role="alert"
          className="rounded-lg border px-4 py-3 text-sm"
          style={{ borderColor: "oklch(0.6 0.2 25 / 45%)", background: "oklch(0.6 0.2 25 / 10%)" }}
        >
          {serverError}
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="btn-sheen group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 font-display text-sm font-semibold tracking-[0.1em] text-primary-foreground uppercase hover:bg-emerald-bright disabled:pointer-events-none disabled:opacity-60 sm:w-auto"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
            Sending…
          </>
        ) : (
          <>
            <Send
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden
            />
            Send Message
          </>
        )}
      </button>
    </form>
  );
}
