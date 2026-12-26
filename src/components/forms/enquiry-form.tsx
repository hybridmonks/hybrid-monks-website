"use client";

import { X } from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useRef, useState, type ComponentProps } from "react";
import { useForm, useWatch } from "react-hook-form";
import { buttonClass } from "@/components/ui/button";
import { enquirySchema, serviceOptions, supportOptions, timingOptions, type Enquiry, type Purpose } from "@/lib/enquiry";
import { onServicePicked } from "@/lib/pick-service";

const control =
  "mt-2 w-full rounded-md border border-slate/60 bg-white px-4 text-base text-navy aria-invalid:border-2 aria-invalid:border-red-700";

function FieldError({ id, message }: { id: string; message?: string }) {
  return message ? <p id={id} className="mt-1.5 text-sm font-semibold text-red-700">{message}</p> : null;
}

function Field({
  label,
  error,
  optional,
  name,
  ...props
}: ComponentProps<"input"> & { label: string; error?: string; optional?: boolean; name: string }) {
  const id = `enquiry-${name}`;
  return (
    <div>
      <label htmlFor={id} className="font-semibold">
        {label} {optional && <span className="font-normal text-slate">(optional)</span>}
      </label>
      <input
        id={id}
        name={name}
        className={`${control} h-12`}
        aria-required={!optional}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        {...props}
      />
      <FieldError id={`${id}-error`} message={error} />
    </div>
  );
}

const formLabel: Record<Purpose, string> = {
  project: "Project enquiry",
  quote: "Quote request",
  partnership: "Partnership enquiry",
  contact: "Contact form",
};
const detailsLabel: Record<Purpose, string> = {
  project: "Project details",
  quote: "What do you need quoted?",
  partnership: "About your agency and the work you need covered",
  contact: "Your message",
};
const submitLabel: Record<Purpose, string> = {
  project: "Send Enquiry",
  quote: "Request a Quote",
  partnership: "Start the Conversation",
  contact: "Send Message",
};

function Select({ label, name, options, ...props }: ComponentProps<"select"> & { label: string; name: string; options: readonly string[] }) {
  const id = `enquiry-${name}`;
  return (
    <div>
      <label htmlFor={id} className="font-semibold">
        {label} <span className="font-normal text-slate">(optional)</span>
      </label>
      <select id={id} name={name} className={`${control} h-12`} {...props}>
        <option value="">Choose one</option>
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
    </div>
  );
}

/** `purpose` decides which questions are asked, and is sent with the enquiry. */
export function EnquiryForm({ purpose = "project" }: { purpose?: Purpose }) {
  const general = purpose === "contact";
  const [sent, setSent] = useState(false);
  const [failure, setFailure] = useState("");
  const success = useRef<HTMLDivElement>(null);
  const {
    register,
    handleSubmit,
    getValues,
    setValue,
    control: formControl,
    formState: { errors, isSubmitting },
  } = useForm<Enquiry>({
    resolver: zodResolver(enquirySchema(purpose)),
    defaultValues: {
      name: "", email: "", company: "", website: "", country: "", services: [], topic: "", support: "", timing: "", purpose, details: "", fax: "",
    },
  });

  const topic = useWatch({ control: formControl, name: "topic" });

  useEffect(
    () =>
      onServicePicked(({ service, topic }) => {
        setValue("services", [...new Set([...getValues("services"), service])]);
        setValue("topic", topic ?? "");
      }),
    [getValues, setValue],
  );

  useEffect(() => {
    if (sent) success.current?.focus();
  }, [sent]);

  async function onSubmit(values: Enquiry) {
    setFailure("");
    try {
      const res = await fetch("/api/enquiry/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const result = (await res.json()) as { ok: boolean; message?: string };
      if (result.ok) setSent(true);
      else setFailure(result.message ?? "Your message was not sent. Please try again.");
    } catch {
      setFailure("Your message was not sent. Check your connection and try again.");
    }
  }

  const panel = "rounded-lg bg-white p-6 text-navy shadow-lift sm:p-9";

  if (sent) {
    return (
      <div ref={success} tabIndex={-1} role="status" className={`${panel} self-start outline-none`}>
        <h3 className="text-2xl font-bold">{general ? "Your message has been sent" : "Your enquiry has been sent"}</h3>
        <p className="mt-3 leading-relaxed text-slate">
          Thank you. We will read it and reply to the email address you gave us.
        </p>
      </div>
    );
  }

  return (
    <form
      method="post"
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      aria-label={formLabel[purpose]}
      className={`${panel} [&_:focus-visible]:outline-electric`}
    >
      {topic && (
        <p className="mb-6 flex items-center justify-between gap-3 rounded-md bg-surface py-1 pl-4">
          <span>Asking about: <b>{topic}</b></span>
          <button
            type="button"
            aria-label={`Remove ${topic}`}
            onClick={() => setValue("topic", "")}
            className="grid size-11 shrink-0 place-items-center rounded-md hover:text-electric"
          >
            <X aria-hidden className="size-5" />
          </button>
        </p>
      )}
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Your name" autoComplete="name" error={errors.name?.message} {...register("name")} />
        <Field label="Business email" type="email" autoComplete="email" error={errors.email?.message} {...register("email")} />
        <Field label="Agency or company" optional={general} autoComplete="organization" error={errors.company?.message} {...register("company")} />
        {!general && <Field label="Website" optional inputMode="url" autoComplete="url" error={errors.website?.message} {...register("website")} />}
        <Field label="Country" optional={general} autoComplete="country-name" error={errors.country?.message} {...register("country")} />
        {!general && <Select label="Type of support" options={supportOptions} {...register("support")} />}
        {purpose === "quote" && <div className="sm:col-span-2"><Select label="When do you need it?" options={timingOptions} {...register("timing")} /></div>}
      </div>

      {!general && <fieldset className="mt-6" aria-describedby={errors.services ? "enquiry-services-error" : undefined}>
        <legend className="font-semibold">Services you need</legend>
        <div className={`mt-2 grid grid-cols-1 gap-x-4 min-[400px]:grid-cols-2 ${purpose === "quote" ? "" : "sm:grid-cols-3"}`}>
          {serviceOptions.map((s) => (
            <label key={s} className="flex min-h-11 cursor-pointer items-center gap-2.5">
              <input type="checkbox" value={s} className="size-5 shrink-0 accent-electric" {...register("services")} />
              {s}
            </label>
          ))}
        </div>
        <FieldError id="enquiry-services-error" message={errors.services?.message} />
      </fieldset>}

      <div className="mt-5">
        <label htmlFor="enquiry-details" className="font-semibold">{detailsLabel[purpose]}</label>
        <textarea
          id="enquiry-details"
          rows={5}
          aria-required
          aria-invalid={!!errors.details}
          aria-describedby={errors.details ? "enquiry-details-error" : undefined}
          className={`${control} py-3`}
          {...register("details")}
        />
        <FieldError id="enquiry-details-error" message={errors.details?.message} />
      </div>

      <div aria-hidden className="absolute -left-[9999px]">
        <label>
          Leave this empty
          <input tabIndex={-1} autoComplete="off" {...register("fax")} />
        </label>
      </div>

      <div role="alert">
        {failure && (
          <p className="mt-5 rounded-md border border-red-700 bg-red-50 p-4 font-semibold text-red-800">{failure}</p>
        )}
      </div>
      <button type="submit" disabled={isSubmitting} className={`${buttonClass()} mt-6 w-full disabled:opacity-70`}>
        {isSubmitting ? "Sending…" : submitLabel[purpose]}
      </button>
    </form>
  );
}
