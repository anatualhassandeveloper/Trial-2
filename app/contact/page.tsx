import { createMetadata } from "@/lib/metadata";
import ContactClient from "./contact-client";

export const metadata = createMetadata({
  title: "Contact",
  description:
    "Get in touch with Anatu Realty. Schedule a consultation or speak with an agent.",
  path: "/contact",
});

export default function ContactPage() {
  return <ContactClient />;
}
