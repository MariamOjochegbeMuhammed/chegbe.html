import { PageHero } from "@/components/layout/PageHero";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Privacy Policy", "How XYZ.Ltd collects, uses and protects information submitted through this website.", "/privacy");

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy policy." crumbs={[{ label: "Privacy Policy" }]} />
      <article className="bg-paper py-20 text-ink">
        <div className="container-x max-w-3xl space-y-6 leading-relaxed text-ink/80">
          <p className="border-l-2 border-gold pl-4 text-sm text-ink/60">
            Template text. Have this policy reviewed against the laws that apply to your business before launch.
          </p>
          <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold text-ink">Information we collect</h2>
          <p>
            When you submit the enquiry form on this website, {siteConfig.name} receives the details you provide: your name, email address, optional phone
            number, project information and any optional attachment.
          </p>
          <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold text-ink">How we use it</h2>
          <p>We use this information only to respond to your enquiry and to discuss the services you ask about. We do not sell your personal information.</p>
          <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold text-ink">Third parties</h2>
          <p>
            Enquiries are delivered through an email provider configured by the site owner. If WhatsApp, social media or spam-protection services are used,
            those services handle data under their own policies.
          </p>
          <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold text-ink">Your rights</h2>
          <p>You may ask us to access, correct or delete the information you have sent us by contacting {siteConfig.contact.email}.</p>
        </div>
      </article>
    </>
  );
}
