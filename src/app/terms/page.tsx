import { PageHero } from "@/components/layout/PageHero";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Terms and Conditions", "The terms that apply to your use of the XYZ.Ltd website.", "/terms");

export default function TermsPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Terms and conditions." crumbs={[{ label: "Terms and Conditions" }]} />
      <article className="bg-paper py-20 text-ink">
        <div className="container-x max-w-3xl space-y-6 leading-relaxed text-ink/80">
          <p className="border-l-2 border-gold pl-4 text-sm text-ink/60">
            Template text. Have these terms reviewed against the laws that apply to your business before launch.
          </p>
          <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold text-ink">Use of this website</h2>
          <p>
            The content of this website is provided by {siteConfig.name} for general information. By using the website you agree to use it lawfully and not to
            misuse its forms or services.
          </p>
          <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold text-ink">Sample content</h2>
          <p>
            Sample projects, articles and testimonials are illustrative and are marked as such. They do not represent verified projects, endorsements or results.
          </p>
          <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold text-ink">Services and quotations</h2>
          <p>
            Information on this website does not constitute a binding offer. Scope, fees and timelines for any project are agreed in writing between{" "}
            {siteConfig.name} and the client.
          </p>
          <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold text-ink">Intellectual property</h2>
          <p>Designs, drawings, text and images on this website are the property of {siteConfig.name} or its licensors and may not be reproduced without permission.</p>
          <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold text-ink">Contact</h2>
          <p>Questions about these terms can be sent to {siteConfig.contact.email}.</p>
        </div>
      </article>
    </>
  );
}
