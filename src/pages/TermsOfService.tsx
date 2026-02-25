import SharedHeader from "../components/SharedHeader";

export default function TermsOfService() {
  return (
    <div className="sm:px-6 max-w-[1440px] mr-auto ml-auto pr-4 pb-0 pl-4">
      <SharedHeader
        title="Terms of Service"
        description="Rules and guidelines for using Aura."
      />
      <div className="mt-16 max-w-3xl mx-auto pb-24 prose prose-gray">
        <h2 className="text-2xl font-semibold text-gray-900 mb-4 mt-8">
          1. Vintage Condition
        </h2>
        <p className="text-gray-600 leading-relaxed mb-6">
          Due to the nature of vintage goods, items may show signs of wear, age,
          and imperfection. All flaws are carefully documented in the item
          description and photography. By purchasing, you acknowledge the
          pre-owned nature of our inventory.
        </p>

        <h2 className="text-2xl font-semibold text-gray-900 mb-4 mt-8">
          2. Pricing and Availability
        </h2>
        <p className="text-gray-600 leading-relaxed mb-6">
          Because most of our items are 1-of-1 pieces, inventory is strictly
          allocated on a first-come, first-served basis. Having an item in your
          cart does not guarantee availability. Prices for our products are
          subject to change without notice.
        </p>

        <h2 className="text-2xl font-semibold text-gray-900 mb-4 mt-8">
          3. Returns and Refunds
        </h2>
        <p className="text-gray-600 leading-relaxed mb-6">
          We reserve the right to refuse a return if the item appears to have
          been worn or if the Aura security tag has been removed or tampered
          with. Please refer to our FAQ for detailed return requirements.
        </p>
      </div>
    </div>
  );
}
