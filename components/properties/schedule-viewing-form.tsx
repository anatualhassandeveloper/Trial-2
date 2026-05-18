"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const schema = z.object({
  full_name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email required"),
  phone: z.string().optional(),
  message: z.string().min(10, "Please provide more details"),
  preferred_date: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

interface ScheduleViewingFormProps {
  propertyId: string;
  propertyTitle: string;
}

export function ScheduleViewingForm({
  propertyId,
  propertyTitle,
}: ScheduleViewingFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      message: `I would like to schedule a viewing for ${propertyTitle}.`,
    },
  });

  const onSubmit = async (data: FormData) => {
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          property_id: propertyId,
          type: "viewing",
        }),
      });

      if (!res.ok) throw new Error("Failed to submit");

      toast.success("Viewing request submitted. We will contact you shortly.");
      reset();
    } catch {
      toast.error("Something went wrong. Please try again.");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <Label htmlFor="view-name">Full Name</Label>
        <Input id="view-name" {...register("full_name")} className="mt-1.5" />
        {errors.full_name && (
          <p className="mt-1 text-xs text-red-600">{errors.full_name.message}</p>
        )}
      </div>
      <div>
        <Label htmlFor="view-email">Email</Label>
        <Input
          id="view-email"
          type="email"
          {...register("email")}
          className="mt-1.5"
        />
        {errors.email && (
          <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>
        )}
      </div>
      <div>
        <Label htmlFor="view-phone">Phone</Label>
        <Input id="view-phone" {...register("phone")} className="mt-1.5" />
      </div>
      <div>
        <Label htmlFor="view-date">Preferred Date</Label>
        <Input
          id="view-date"
          type="date"
          {...register("preferred_date")}
          className="mt-1.5"
        />
      </div>
      <div>
        <Label htmlFor="view-message">Message</Label>
        <Textarea
          id="view-message"
          {...register("message")}
          className="mt-1.5"
          rows={4}
        />
        {errors.message && (
          <p className="mt-1 text-xs text-red-600">{errors.message.message}</p>
        )}
      </div>
      <Button type="submit" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? "Submitting..." : "Schedule Viewing"}
      </Button>
    </form>
  );
}
