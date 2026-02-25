import SharedHeader from "../components/SharedHeader";

export default function PrivacyPolicy() {
  return (
    <div className="sm:px-6 max-w-[1440px] mr-auto ml-auto pr-4 pb-0 pl-4">
      <SharedHeader
        title="Privacy Policy"
        description="How we protect your data and privacy."
      />
      <div className="mt-16 max-w-3xl mx-auto pb-24 prose prose-gray">
        <h2 className="text-2xl font-semibold text-gray-900 mb-4 mt-8">
          1. Information We Collect
        </h2>
        <p className="text-gray-600 leading-relaxed mb-6">
          When you purchase something from our store, as part of the buying and
          selling process, we collect the personal information you give us such
          as your name, address and email address. When you browse our store, we
          also automatically receive your computer’s internet protocol (IP)
          address.
        </p>

        <h2 className="text-2xl font-semibold text-gray-900 mb-4 mt-8">
          2. Consent
        </h2>
        <p className="text-gray-600 leading-relaxed mb-6">
          When you provide us with personal information to complete a
          transaction, verify your credit card, place an order, arrange for a
          delivery or return a purchase, we imply that you consent to our
          collecting it and using it for that specific reason only.
        </p>

        <h2 className="text-2xl font-semibold text-gray-900 mb-4 mt-8">
          3. Shopify
        </h2>
        <p className="text-gray-600 leading-relaxed mb-6">
          Our store is hosted on Shopify Inc. They provide us with the online
          e-commerce platform that allows us to sell our products and services
          to you. Your data is stored through Shopify’s data storage, databases
          and the general Shopify application.
        </p>
      </div>
    </div>
  );
}
