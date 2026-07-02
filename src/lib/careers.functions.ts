import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const FIELDS = [
  "Account Officer",
  "Business Development",
  "Facility Manager",
  "Front Desk",
  "Procurement",
  "Janitor",
  "Social Media Officer",
] as const;

export const applicationSchema = z.object({
  name: z.string().trim().min(2, "Name is required").max(100, "Name must be less than 100 characters"),
  email: z.string().trim().email("Please enter a valid email").max(255, "Email must be less than 255 characters"),
  age: z.coerce.number().int().min(16, "Age must be at least 16").max(100, "Age must be less than 100").optional(),
  gender: z.enum(["Male", "Female"]).optional(),
  address: z.string().trim().max(300, "Address must be less than 300 characters").optional(),
  fieldOfInterest: z.enum(FIELDS, { message: "Please select a field of interest" }),
  message: z.string().trim().max(2000, "Message must be less than 2000 characters").optional(),
  cvPath: z.string().max(500).optional(),
});

export type ApplicationInput = z.infer<typeof applicationSchema>;
export const FIELD_OPTIONS = FIELDS.map((f) => f);

export const submitApplication = createServerFn({ method: "POST" })
  .inputValidator((data) => applicationSchema.parse(data))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    const { error } = await supabaseAdmin.from("job_applications").insert({
      name: data.name,
      email: data.email,
      age: data.age ?? null,
      gender: data.gender ?? null,
      address: data.address ?? null,
      field_of_interest: data.fieldOfInterest,
      message: data.message ?? null,
      cv_path: data.cvPath ?? null,
    });

    if (error) {
      console.error("[submitApplication] insert error:", error);
      throw new Error("Failed to submit application. Please try again.");
    }

    return { success: true };
  });
