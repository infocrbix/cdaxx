import PageHero from "../components/PageHero";
import usePageTitle from "../hooks/usePageTitle";
import { SITE } from "../config/site";

// NOTE: This is general wording to get the page live. Have your legal advisor
// review it and add your exact payment methods and refund window.
const Section = ({ id, title, children }) => (
  <section id={id} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6 scroll-mt-28">
    <h2 className="text-xl font-semibold mb-3 text-gray-800">{title}</h2>
    <div className="text-gray-700 leading-relaxed space-y-3">{children}</div>
  </section>
);

export default function Terms() {
  usePageTitle("Policies");
  return (
    <div className="bg-blue-50">
      <PageHero
        title="Terms, payment and refund policies"
        subtitle="How CDAXX courses, payments and refunds work."
        crumbs={[{ label: "Policies" }]}
      />
      <div className="max-w-4xl mx-auto px-6 py-14">
        <Section id="terms" title="Terms and conditions">
          <p>
            By using this website or the CDAXX app you agree to use them lawfully and only for your own learning.
            Course content, videos and materials belong to {SITE.company} or its trainers and may not be copied,
            shared or resold without written permission.
          </p>
          <p>
            We may update courses, schedules and this website from time to time. We aim to give notice of changes
            that affect enrolled learners.
          </p>
        </Section>
        <Section id="payments" title="Payment policy">
          <p>
            Course fees and any combo package prices are confirmed in writing before you pay. Available payment
            methods are shared when you enquire or enrol. Please keep your payment receipt for your records.
          </p>
        </Section>
        <Section id="refunds" title="Refund policy">
          <p>
            Refund and cancellation terms for each course or package are confirmed before payment. If you have a
            question about a payment or want to request a refund, write to us at{" "}
            <a className="text-blue-700 underline" href={`mailto:${SITE.email}`}>{SITE.email}</a> with your name,
            course and payment details.
          </p>
        </Section>
        <Section id="privacy" title="Privacy">
          <p>
            Read how we handle your personal information on our{" "}
            <a className="text-blue-700 underline" href="/privacy">Privacy Policy</a> page.
          </p>
        </Section>
      </div>
    </div>
  );
}
