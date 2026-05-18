import { createMetadata } from "@/lib/metadata";
import { SITE_NAME } from "@/lib/constants";
import ContactClient from "./contact-client";

export const metadata = createMetadata({
  title: "Contact",
  description:
    `Get in touch with ${SITE_NAME}. Schedule a consultation or speak with an agent.`,
  path: "/contact",
});

export default function ContactPage() {
  return <ContactClient />;
}
