"use client";

import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { CONTACT, SITE_NAME } from "@/lib/constants";

export default function AdminSettingsPage() {
  const { register, handleSubmit } = useForm({
    defaultValues: {
      brand_name: SITE_NAME,
      contact_email: CONTACT.email,
      contact_phone: CONTACT.phone,
      contact_location: CONTACT.location,
      seo_title: `${SITE_NAME} — Exceptional Homes for Modern Living`,
      seo_description:
        `Discover exceptional homes with ${SITE_NAME}. Premium residential and luxury real estate.`,
    },
  });

  const onSubmit = () => {
    toast.success("Settings saved successfully.");
  };

  return (
    <div>
      <h1 className="font-serif text-3xl font-semibold text-charcoal-900">
        Site Settings
      </h1>
      <p className="mt-1 text-charcoal-600">
        Manage branding, contact info, and SEO defaults.
      </p>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="mt-8 max-w-2xl space-y-8"
      >
        <div className="rounded-sm border border-neutral-200 bg-white p-6">
          <h2 className="font-serif text-lg font-semibold">Branding</h2>
          <div className="mt-4 space-y-4">
            <div>
              <Label htmlFor="brand_name">Brand Name</Label>
              <Input id="brand_name" {...register("brand_name")} className="mt-1.5" />
            </div>
          </div>
        </div>

        <div className="rounded-sm border border-neutral-200 bg-white p-6">
          <h2 className="font-serif text-lg font-semibold">Contact Information</h2>
          <div className="mt-4 space-y-4">
            <div>
              <Label htmlFor="contact_email">Email</Label>
              <Input id="contact_email" {...register("contact_email")} className="mt-1.5" />
            </div>
            <div>
              <Label htmlFor="contact_phone">Phone</Label>
              <Input id="contact_phone" {...register("contact_phone")} className="mt-1.5" />
            </div>
            <div>
              <Label htmlFor="contact_location">Location</Label>
              <Input id="contact_location" {...register("contact_location")} className="mt-1.5" />
            </div>
          </div>
        </div>

        <div className="rounded-sm border border-neutral-200 bg-white p-6">
          <h2 className="font-serif text-lg font-semibold">SEO Defaults</h2>
          <div className="mt-4 space-y-4">
            <div>
              <Label htmlFor="seo_title">Default Title</Label>
              <Input id="seo_title" {...register("seo_title")} className="mt-1.5" />
            </div>
            <div>
              <Label htmlFor="seo_description">Default Description</Label>
              <Textarea id="seo_description" {...register("seo_description")} className="mt-1.5" rows={3} />
            </div>
          </div>
        </div>

        <Button type="submit">Save Settings</Button>
      </form>
    </div>
  );
}
