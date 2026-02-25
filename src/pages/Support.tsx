import SharedHeader from "../components/SharedHeader";

export default function Support() {
  const faqs = [
    {
      question: "How do you authenticate your vintage items?",
      answer:
        "Every item goes through a rigorous multi-point authentication process by our in-house experts. We check hardware, tags, stitching, and materials against our archive of historical fashion data.",
    },
    {
      question: "What is your return policy?",
      answer:
        "We accept returns within 14 days of delivery for store credit or a full refund, provided the item is returned in its original purchased condition with our security tags still attached.",
    },
    {
      question: "Do you ship internationally?",
      answer:
        "Yes, we ship worldwide via DHL Express. International shipping rates are calculated at checkout based on destination and package weight.",
    },
    {
      question: "How is the condition of an item determined?",
      answer:
        "We use a strict grading system: Pristine (like new/deadstock), Excellent (minimal signs of wear), Very Good (minor flaws noted in description), and Good (visible wear, structurally sound).",
    },
  ];

  return (
    <div className="sm:px-6 max-w-[1440px] mr-auto ml-auto pr-4 pb-0 pl-4">
      <SharedHeader
        title="FAQ & Support"
        description="Everything you need to know about shopping with Aura."
      />
      <div className="mt-16 max-w-3xl mx-auto pb-24">
        <div className="space-y-6">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="p-6 md:p-8 bg-white rounded-3xl border border-gray-100 shadow-sm"
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                {faq.question}
              </h3>
              <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
