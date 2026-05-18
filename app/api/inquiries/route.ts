import { NextResponse } from "next/server";
import { z } from "zod";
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

    return NextResponse.json({ success: true, id: crypto.randomUUID() });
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
