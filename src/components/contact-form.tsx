"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { contactFormSchema, type ContactFormValues } from "@/lib/validators";

const defaultValues: ContactFormValues = {
  name: "",
  email: "",
  company: "",
  service: "",
  budget: "",
  timeline: "",
  message: "",
};

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues,
  });

  const onSubmit = async (values: ContactFormValues) => {
    setStatus("sending");

    try {
      const subject = encodeURIComponent(`Vedixa project inquiry from ${values.name}`);
      const body = encodeURIComponent(
        [
          `Name: ${values.name}`,
          `Email: ${values.email}`,
          `Company: ${values.company || "Not provided"}`,
          `Primary need: ${values.service}`,
          `Budget range: ${values.budget}`,
          `Timeline: ${values.timeline}`,
          "",
          values.message,
        ].join("\n"),
      );

      const mailtoUrl = `mailto:hello@vedixa.com?subject=${subject}&body=${body}`;
      const link = document.createElement("a");
      link.href = mailtoUrl;
      link.rel = "noreferrer noopener";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      reset(defaultValues);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid gap-5">
      <div className="grid gap-5 md:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="name">Full name</Label>
          <Input id="name" placeholder="Your name" {...register("name")} />
          {errors.name ? <p className="text-sm text-red-500">{errors.name.message}</p> : null}
        </div>
        <div className="grid gap-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" placeholder="name@company.com" {...register("email")} />
          {errors.email ? <p className="text-sm text-red-500">{errors.email.message}</p> : null}
        </div>
        <div className="grid gap-2">
          <Label htmlFor="company">Company</Label>
          <Input id="company" placeholder="Organization or studio" {...register("company")} />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="service">Primary need</Label>
          <Input
            id="service"
            placeholder="Software, AI, web, mobile, BIM, interiors..."
            {...register("service")}
          />
          {errors.service ? <p className="text-sm text-red-500">{errors.service.message}</p> : null}
        </div>
        <div className="grid gap-2">
          <Label htmlFor="budget">Budget range</Label>
          <Input id="budget" placeholder="$25k - $50k" {...register("budget")} />
          {errors.budget ? <p className="text-sm text-red-500">{errors.budget.message}</p> : null}
        </div>
        <div className="grid gap-2">
          <Label htmlFor="timeline">Timeline</Label>
          <Input id="timeline" placeholder="2-3 months" {...register("timeline")} />
          {errors.timeline ? <p className="text-sm text-red-500">{errors.timeline.message}</p> : null}
        </div>
      </div>

      <div className="grid gap-2">
        <Label htmlFor="message">Project overview</Label>
        <Textarea
          id="message"
          placeholder="Tell us what you are building, the outcomes you want, and where you need leverage."
          {...register("message")}
        />
        {errors.message ? <p className="text-sm text-red-500">{errors.message.message}</p> : null}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted-foreground">
          We usually respond within one business day with a concise next step.
        </p>
        <Button type="submit" variant="accent" className="w-full sm:w-auto" disabled={status === "sending"}>
          {status === "sending" ? <Loader2 className="h-4 w-4 animate-spin" /> : <ArrowRight className="h-4 w-4" />}
          Send inquiry
        </Button>
      </div>

      {status === "success" ? (
        <div className="flex items-center gap-2 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-700 dark:text-emerald-300">
          <CheckCircle2 className="h-4.5 w-4.5" />
          Your email app should open with the brief prefilled. We will get back to you shortly.
        </div>
      ) : null}

      {status === "error" ? <p className="text-sm text-red-500">Something went wrong. Please try again.</p> : null}
    </form>
  );
}