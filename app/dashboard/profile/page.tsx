"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const schema = z.object({
  full_name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

export default function ProfilePage() {
  const {
    register,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      full_name: "",
      email: "",
      phone: "",
    },
  });

  const onSubmit = async () => {
    toast.success("Profile updated successfully.");
  };

  return (
    <div>
      <h1 className="font-serif text-3xl font-semibold text-charcoal-900">
        Profile Settings
      </h1>
      <p className="mt-1 text-charcoal-600">
        Manage your account information and preferences.
      </p>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="mt-8 max-w-lg space-y-4 rounded-sm border border-neutral-200 bg-white p-6"
      >
        <div>
          <Label htmlFor="full_name">Full Name</Label>
          <Input id="full_name" {...register("full_name")} className="mt-1.5" />
        </div>
        <div>
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" {...register("email")} className="mt-1.5" />
        </div>
        <div>
          <Label htmlFor="phone">Phone</Label>
          <Input id="phone" {...register("phone")} className="mt-1.5" />
        </div>
        <Button type="submit" disabled={isSubmitting}>
          Save Changes
        </Button>
      </form>
    </div>
  );
}
