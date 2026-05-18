import { SITE_NAME, SITE_TAGLINE, SITE_URL } from "@/lib/constants";
import type { Metadata } from "next";

export const metadataBase = new URL(SITE_URL);

interface PageMetadataOptions {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
}

export function createMetadata({
  title,
  description,
  path = "",
  image = "/og-image.jpg",
}: PageMetadataOptions = {}): Metadata {
  const fullTitle = title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} — ${SITE_TAGLINE}`;
  const desc =
    description ||
    `Discover exceptional homes with ${SITE_NAME}. Premium residential and luxury real estate with transparency, expertise, and personalized service.`;

  const url = `${process.env.APP_BASE_URL || "http://localhost:3000"}${path}`;

  return {
    title: fullTitle,
    description: desc,
    openGraph: {
      title: fullTitle,
      description: desc,
      url,
      siteName: SITE_NAME,
      images: [{ url: image, width: 1200, height: 630 }],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: desc,
      images: [image],
    },
  };
}
