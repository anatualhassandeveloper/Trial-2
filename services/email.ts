import { Resend } from "resend";
import { CONTACT, SITE_NAME } from "@/lib/constants";

const resend = process.env.RESEND_API_KEY
  ? new Resend(process.env.RESEND_API_KEY)
  : null;

interface InquiryEmailData {
  fullName: string;
  email: string;
  phone?: string;
  message: string;
  propertyTitle?: string;
}

export async function sendInquiryEmail(data: InquiryEmailData) {
  if (!resend) {
    console.log("[Email] Inquiry received (Resend not configured):", data);
    return { success: true, mock: true };
  }

  try {
    await resend.emails.send({
      from: `${SITE_NAME} <onboarding@resend.dev>`,
      to: CONTACT.email,
      replyTo: data.email,
      subject: `New Inquiry${data.propertyTitle ? `: ${data.propertyTitle}` : ""}`,
      html: `
        <h2>New Property Inquiry</h2>
        <p><strong>Name:</strong> ${data.fullName}</p>
        <p><strong>Email:</strong> ${data.email}</p>
        <p><strong>Phone:</strong> ${data.phone || "Not provided"}</p>
        ${data.propertyTitle ? `<p><strong>Property:</strong> ${data.propertyTitle}</p>` : ""}
        <p><strong>Message:</strong></p>
        <p>${data.message}</p>
      `,
    });

    return { success: true };
  } catch (error) {
    console.error("[Email] Failed to send inquiry:", error);
    return { success: false, error };
  }
}

export async function sendContactEmail(data: InquiryEmailData) {
  return sendInquiryEmail(data);
}
