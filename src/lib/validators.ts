import { z } from "zod";

export const contactFormSchema = z.object({
  name: z.string().min(2, "Please enter your name."),
  email: z.string().email("Please enter a valid email address."),
  company: z.string().optional(),
  service: z.string().min(2, "Please tell us what you need."),
  budget: z.string().min(2, "Please share a budget range."),
  timeline: z.string().min(2, "Please share a timeline."),
  message: z.string().min(20, "Please add a short project summary."),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;