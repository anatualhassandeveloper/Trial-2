import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { sendInquiryEmail } from "@/services/email";
import { mockProperties } from "@/data/mock-data";

const schema = z.object({
  full_name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  message: z.string().min(5),
  property_id: z.string().optional(),
  type: z.string().optional(),
  preferred_date: z.string().optional(),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const data = schema.parse(body);

    const supabase = await createClient();
    let inquiryId = crypto.randomUUID();

    if (supabase) {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      const { data: inquiry, error } = await supabase
        .from("inquiries")
        .insert({
          property_id: data.property_id || null,
          user_id: user?.id || null,
          full_name: data.full_name,
          email: data.email,
          phone: data.phone || null,
          message: data.message,
          status: "new",
        })
        .select()
        .single();

      if (error) {
        console.error("[Inquiry] DB error:", error);
      } else if (inquiry) {
        inquiryId = inquiry.id;
      }
    }

    const property = data.property_id
      ? mockProperties.find((p) => p.id === data.property_id)
      : null;

    await sendInquiryEmail({
      fullName: data.full_name,
      email: data.email,
      phone: data.phone,
      message: data.message,
      propertyTitle: property?.title,
    });

    return NextResponse.json({ success: true, id: inquiryId });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Invalid form data", details: error.issues },
        { status: 400 }
      );
    }
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
