"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Mail, MapPin, Phone } from "lucide-react";
import { FadeIn } from "@/components/motion/fade-in";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { CONTACT } from "@/lib/constants";

const schema = z.object({
  full_name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email required"),
  phone: z.string().optional(),
  message: z.string().min(10, "Please provide more details"),
});

type FormData = z.infer<typeof schema>;

export default function ContactClient() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      toast.success("Message sent. We will get back to you shortly.");
      reset();
    } catch {
      toast.error("Failed to send message. Please try again.");
    }
  };

  return (
    <div className="section-padding pt-32">
      <div className="container-wide">
        <FadeIn className="text-center">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-gold-600">
            Get in Touch
          </p>
          <h1 className="mt-2 font-serif text-5xl font-semibold text-charcoal-900">
            Contact Us
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-charcoal-600">
            Have a question or ready to start your real estate journey? Our
            team is here to help.
          </p>
        </FadeIn>

        <div className="mt-16 grid gap-12 lg:grid-cols-2">
          <FadeIn delay={0.1}>
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-sm bg-gold-100 text-gold-600">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-medium text-charcoal-900">Location</h3>
                  <p className="mt-1 text-charcoal-600">{CONTACT.location}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-sm bg-gold-100 text-gold-600">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-medium text-charcoal-900">Email</h3>
                  <a
                    href={`mailto:${CONTACT.email}`}
                    className="mt-1 text-charcoal-600 hover:text-gold-600"
                  >
                    {CONTACT.email}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-sm bg-gold-100 text-gold-600">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-medium text-charcoal-900">Phone</h3>
                  <a
                    href={`tel:${CONTACT.phone}`}
                    className="mt-1 text-charcoal-600 hover:text-gold-600"
                  >
                    {CONTACT.phone}
                  </a>
                  <p className="mt-1 text-sm text-neutral-400">{CONTACT.name}</p>
                </div>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="rounded-sm border border-neutral-200 bg-white p-8"
            >
              <h2 className="font-serif text-2xl font-semibold text-charcoal-900">
                Send a Message
              </h2>
              <div className="mt-6 space-y-4">
                <div>
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" {...register("full_name")} className="mt-1.5" />
                  {errors.full_name && (
                    <p className="mt-1 text-xs text-red-600">{errors.full_name.message}</p>
                  )}
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" {...register("email")} className="mt-1.5" />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>
                  )}
                </div>
                <div>
                  <Label htmlFor="phone">Phone</Label>
                  <Input id="phone" {...register("phone")} className="mt-1.5" />
                </div>
                <div>
                  <Label htmlFor="message">Message</Label>
                  <Textarea id="message" {...register("message")} className="mt-1.5" rows={5} />
                  {errors.message && (
                    <p className="mt-1 text-xs text-red-600">{errors.message.message}</p>
                  )}
                </div>
                <Button type="submit" className="w-full" disabled={isSubmitting}>
                  {isSubmitting ? "Sending..." : "Send Message"}
                </Button>
              </div>
            </form>
          </FadeIn>
        </div>
      </div>
    </div>
  );
}
