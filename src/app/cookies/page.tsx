import type { Metadata } from "next";
import { Cookie } from "lucide-react";
import { legalDocs } from "@/content/legal";
import { footer } from "@/content/ui";
import { LegalPage } from "@/components/layout/legal-page";
import { CookieSettingsButton } from "@/components/layout/cookie-banner";
import { buttonClasses } from "@/components/ui/button";

const doc = legalDocs.cookies;

export const metadata: Metadata = {
  title: doc.title,
  description: doc.description,
  alternates: { canonical: `/${doc.slug}` },
};

export default function Page() {
  return (
    <LegalPage doc={doc}>
      <div className="mt-12">
        <CookieSettingsButton className={buttonClasses("secondary", "lg")}>
          <Cookie size={18} aria-hidden="true" />
          {footer.cookieSettings}
        </CookieSettingsButton>
      </div>
    </LegalPage>
  );
}
