import type { Metadata } from "next";
import { legalDocs } from "@/content/legal";
import { LegalPage } from "@/components/layout/legal-page";

const doc = legalDocs.privacidad;

export const metadata: Metadata = {
  title: doc.title,
  description: doc.description,
  alternates: { canonical: `/${doc.slug}` },
};

export default function Page() {
  return <LegalPage doc={doc} />;
}
