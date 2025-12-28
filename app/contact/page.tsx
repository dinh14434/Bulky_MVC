import { SectionHeading } from "@/components/ui";
import { ContactClient } from "@/app/contact/ContactClient";

export const metadata = {
  title: "Contact"
};

export default function ContactPage() {
  return (
    <div className="section-padding">
      <div className="container-base space-y-10">
        <SectionHeading
          eyebrow="Contact"
          title="Let’s build something reliable"
          subtitle="Open to backend roles focused on logistics, ERP, and data-intensive systems."
        />
        <ContactClient />
      </div>
    </div>
  );
}
