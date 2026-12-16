import PageHero from "../components/PageHero";
import Accordion from "../components/Accordion";
import usePageTitle from "../hooks/usePageTitle";
import { faqs } from "../data/faqs";
import { useEnquiry } from "../context/EnquiryContext";
import { btnPrimary } from "../components/ui";

export default function FAQs() {
  usePageTitle("FAQs");
  const { openEnquiry } = useEnquiry();
  return (
    <div className="bg-blue-50">
      <PageHero
        title="Frequently asked questions"
        subtitle="Quick answers about courses, fees, certificates, payments and support."
        crumbs={[{ label: "FAQs" }]}
      />
      <section className="max-w-3xl mx-auto px-6 py-14">
        <Accordion items={faqs.map((f) => ({ q: f.q, a: f.a }))} />
        <div className="mt-10 rounded-2xl bg-white p-6 border border-gray-100">
          <h2 className="text-lg font-semibold mb-1">Still have a question?</h2>
          <p className="text-gray-600 mb-4">Send it to us and we will get back to you.</p>
          <button type="button" onClick={() => openEnquiry("enquiry")} className={btnPrimary}>Ask a question</button>
        </div>
      </section>
    </div>
  );
}
