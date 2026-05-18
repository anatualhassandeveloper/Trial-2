"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { createClient } from "@/lib/supabase/client";
import { SITE_NAME } from "@/lib/constants";

const schema = z
  .object({
    full_name: z.string().min(2, "Name is required"),
    email: z.string().email("Valid email required"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirm_password: z.string(),
  })
  .refine((data) => data.password === data.confirm_password, {
    message: "Passwords do not match",
    path: ["confirm_password"],
  });

type FormData = z.infer<typeof schema>;

export function SignupForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    const supabase = createClient();

    if (!supabase) {
      toast.info("Demo mode: Account created. Redirecting to dashboard.");
      router.push("/dashboard");
      return;
    }

    const { error } = await supabase.auth.signUp({
      email: data.email,
      password: data.password,
      options: {
        data: { full_name: data.full_name },
      },
    });

    if (error) {
      toast.error(error.message);
      setLoading(false);
      return;
    }

    toast.success("Account created! Please check your email to verify.");
    router.push("/auth/login");
  };

  return (
    <div className="mx-auto w-full max-w-md">
      <div className="text-center">
        <Link href="/" className="font-serif text-3xl font-semibold text-charcoal-900">
          {SITE_NAME}
        </Link>
        <h1 className="mt-6 font-serif text-2xl font-semibold text-charcoal-900">
          Create Account
        </h1>
        <p className="mt-2 text-sm text-charcoal-600">
          Join Anatu Realty to save properties and manage inquiries.
        </p>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="mt-8 space-y-4 rounded-sm border border-neutral-200 bg-white p-8"
      >
        <div>
          <Label htmlFor="full_name">Full Name</Label>
          <Input id="full_name" {...register("full_name")} className="mt-1.5" />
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
          <Label htmlFor="password">Password</Label>
          <Input
            id="password"
            type="password"
            {...register("password")}
            className="mt-1.5"
          />
          {errors.password && (
            <p className="mt-1 text-xs text-red-600">{errors.password.message}</p>
          )}
        </div>
        <div>
          <Label htmlFor="confirm_password">Confirm Password</Label>
          <Input
            id="confirm_password"
            type="password"
            {...register("confirm_password")}
            className="mt-1.5"
          />
          {errors.confirm_password && (
            <p className="mt-1 text-xs text-red-600">
              {errors.confirm_password.message}
            </p>
          )}
        </div>
        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? "Creating account..." : "Create Account"}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-charcoal-600">
        Already have an account?{" "}
        <Link href="/auth/login" className="font-medium text-gold-600 hover:underline">
          Sign in
        </Link>
      </p>
    </div>
  );
}
