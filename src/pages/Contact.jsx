import PageHero from "../components/PageHero";
import ContactUs from "../components/ContactUs";
import usePageTitle from "../hooks/usePageTitle";

export default function Contact() {
  usePageTitle("Contact Us");
  return (
    <div>
      <PageHero
        title="Contact us"
        subtitle="Ask a question, request a call or message us on WhatsApp. We reply by email or WhatsApp."
        crumbs={[{ label: "Contact" }]}
      />
      <ContactUs />
    </div>
  );
}
