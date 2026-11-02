import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, Loader2, Send } from "lucide-react";

import { submitApplication } from "@/lib/forms.functions";
import { applicationSchema, type ApplicationInput } from "@/lib/form-schemas";

function FieldError({ message }: { message?: string | undefined }) {
  if (!message) return null;
  return (
    <p role="alert" className="mt-1.5 text-xs" style={{ color: "oklch(0.75 0.14 25)" }}>
      {message}
    </p>
  );
}

const inputCls =
  "min-h-12 w-full rounded-lg border border-input bg-background/60 px-4 text-sm text-foreground placeholder:text-muted-foreground transition-colors focus:border-primary/60 focus:outline-none focus:ring-2 focus:ring-ring/40";

export function CareersForm() {
  const submitFn = useServerFn(submitApplication);
  const [serverError, setServerError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ApplicationInput>({
    resolver: zodResolver(applicationSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      role: "",
      portfolioUrl: "",
      message: "",
      website: "",
    },
  });

  const onSubmit = handleSubmit(async (values) => {
    setServerError(null);
    try {
      const result = await submitFn({ data: values });
      if (result.ok) {
        setSuccess(true);
        reset({
          name: "",
          email: "",
          phone: "",
          role: "",
          portfolioUrl: "",
          message: "",
          website: "",
        });
      } else {
        setServerError(result.error);
      }
    } catch (err) {
      if (err instanceof Error && err.name === "ZodError") {
        setServerError("Please check the highlighted fields and try again.");
      } else {
        setServerError("We couldn't submit your application. Please try again in a moment.");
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
        <h3 className="font-display mt-5 text-xl font-bold text-foreground">
          Application received
        </h3>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
          Thank you — your details are with our team. If your profile matches an opening, internship
          or collaboration, we'll reach out on the contact details you provided.
        </p>
        <button
          type="button"
          onClick={() => setSuccess(false)}
          className="mt-6 min-h-11 rounded-lg border border-primary/35 bg-primary/5 px-5 text-sm font-semibold text-primary transition-colors hover:bg-primary/12"
        >
          Submit another application
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="surface-card space-y-5 p-6 sm:p-8"
      aria-label="Application form"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="app-name" className="mb-1.5 block text-sm font-medium text-foreground">
            Full name{" "}
            <span aria-hidden className="text-primary">
              *
            </span>
          </label>
          <input
            id="app-name"
            {...register("name")}
            autoComplete="name"
            placeholder="Your name"
            aria-invalid={!!errors.name}
            className={inputCls}
          />
          <FieldError message={errors.name?.message} />
        </div>
        <div>
          <label htmlFor="app-email" className="mb-1.5 block text-sm font-medium text-foreground">
            Email{" "}
            <span aria-hidden className="text-primary">
              *
            </span>
          </label>
          <input
            id="app-email"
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
          <label htmlFor="app-phone" className="mb-1.5 block text-sm font-medium text-foreground">
            Phone{" "}
            <span aria-hidden className="text-primary">
              *
            </span>
          </label>
          <input
            id="app-phone"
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
          <label htmlFor="app-role" className="mb-1.5 block text-sm font-medium text-foreground">
            Role / track{" "}
            <span aria-hidden className="text-primary">
              *
            </span>
          </label>
          <input
            id="app-role"
            {...register("role")}
            placeholder="e.g. Embedded engineer, internship, collaboration"
            aria-invalid={!!errors.role}
            className={inputCls}
          />
          <FieldError message={errors.role?.message} />
        </div>
      </div>

      <div>
        <label htmlFor="app-portfolio" className="mb-1.5 block text-sm font-medium text-foreground">
          Portfolio / GitHub / LinkedIn <span className="text-muted-foreground">(optional)</span>
        </label>
        <input
          id="app-portfolio"
          type="url"
          {...register("portfolioUrl")}
          placeholder="https://…"
          aria-invalid={!!errors.portfolioUrl}
          className={inputCls}
        />
        <FieldError message={errors.portfolioUrl?.message} />
      </div>

      <div>
        <label htmlFor="app-message" className="mb-1.5 block text-sm font-medium text-foreground">
          About you{" "}
          <span aria-hidden className="text-primary">
            *
          </span>
        </label>
        <textarea
          id="app-message"
          rows={5}
          {...register("message")}
          placeholder="What have you built, studied or taught? What do you want to work on here?"
          aria-invalid={!!errors.message}
          className={`${inputCls} h-auto resize-y py-3`}
        />
        <FieldError message={errors.message?.message} />
      </div>

      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <label htmlFor="app-website">Leave this field empty</label>
        <input
          id="app-website"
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
        className="group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 font-display text-sm font-semibold tracking-[0.1em] text-primary-foreground uppercase shadow-[0_10px_36px_-12px_oklch(0.72_0.19_152/60%)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-emerald-bright disabled:pointer-events-none disabled:opacity-60 sm:w-auto"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
            Submitting…
          </>
        ) : (
          <>
            <Send
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden
            />
            Submit Application
          </>
        )}
      </button>
    </form>
  );
}
