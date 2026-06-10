"use client";

import { useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/lib/site";

export function ContactForm() {
  const t = useTranslations("contact.form");
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      if (!siteConfig.formspreeId) {
        throw new Error("Form not configured");
      }
      const res = await fetch(
        `https://formspree.io/f/${siteConfig.formspreeId}`,
        {
          method: "POST",
          body: formData,
          headers: { Accept: "application/json" },
        }
      );
      if (!res.ok) throw new Error("Form submission failed");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-forest">
          {t("name")}
        </label>
        <input
          type="text"
          id="name"
          name="name"
          required
          placeholder={t("namePlaceholder")}
          className="mt-2 w-full rounded-xl border border-forest/20 bg-white px-4 py-3 text-forest placeholder:text-warm-gray/50 focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/20"
        />
      </div>
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-forest">
          {t("email")}
        </label>
        <input
          type="email"
          id="email"
          name="email"
          required
          placeholder={t("emailPlaceholder")}
          className="mt-2 w-full rounded-xl border border-forest/20 bg-white px-4 py-3 text-forest placeholder:text-warm-gray/50 focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/20"
        />
      </div>
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-forest">
          {t("message")}
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder={t("messagePlaceholder")}
          className="mt-2 w-full rounded-xl border border-forest/20 bg-white px-4 py-3 text-forest placeholder:text-warm-gray/50 focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/20 resize-none"
        />
      </div>

      {status === "success" && (
        <p className="rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          {t("success")}
        </p>
      )}
      {status === "error" && (
        <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800">
          {t("error")}
        </p>
      )}

      <Button type="submit" variant="secondary" disabled={status === "sending"}>
        {status === "sending" ? t("sending") : t("submit")}
      </Button>
    </form>
  );
}
