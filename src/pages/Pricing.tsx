import SharedHeader from "../components/SharedHeader";
import SearchBar from "../components/SearchBar";
import { Check, Info } from "lucide-react";

export default function Pricing() {
  const tiers = [
    {
      title: "Pristine / Deadstock",
      desc: "Items appear unworn. Original tags may still be attached. No flaws whatsoever.",
      priceMod: "Highest Premium",
    },
    {
      title: "Excellent",
      desc: "Worn carefully. Might show imperceptible signs of use but structurally perfect.",
      priceMod: "Standard Premium",
    },
    {
      title: "Very Good",
      desc: "Shows normal wear for its age. May have a tiny, repaired flaw or loose stitch.",
      priceMod: "Baseline Market Value",
    },
    {
      title: "Fair / Distressed",
      desc: "Visible wear, fading, or minor unstitching. Priced for the grunge aesthetic.",
      priceMod: "Discounted",
    },
  ];

  return (
    <div className="sm:px-6 max-w-[1440px] mr-auto ml-auto pr-4 pb-0 pl-4">
      <SharedHeader
        title="Value & Authentication Pricing"
        description="Understanding the worth of true vintage."
      />

      <div className="-mt-16 mb-16 relative z-20">
        <SearchBar placeholder="Search pricing policies, grading tiers..." />
      </div>

      <div className="max-w-5xl mx-auto pb-24">
        {/* Pricing Model Comparison */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20 bg-gray-50 rounded-[40px] p-8 sm:p-12 border border-gray-100">
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold text-gray-900">
              Standard Retail Pricing
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Modern fast-fashion and contemporary retail use a simple
              mathematical formula to determine price, ignoring the
              environmental cost and lifespan of the material.
            </p>
            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
              <div className="flex items-center gap-2 text-sm text-gray-500 mb-2 font-mono">
                FORMULA
              </div>
              <p className="text-lg font-medium text-gray-900">
                Material Cost + Labor + Massive Retail Markup = Retail Price
              </p>
            </div>
            <ul className="space-y-3">
              <li className="flex gap-3 text-gray-600">
                <Check className="w-5 h-5 text-gray-400 shrink-0" /> Focus on
                volume and fast trends.
              </li>
              <li className="flex gap-3 text-gray-600">
                <Check className="w-5 h-5 text-gray-400 shrink-0" /> Artificial
                scarcity through drops.
              </li>
              <li className="flex gap-3 text-gray-600">
                <Check className="w-5 h-5 text-gray-400 shrink-0" /> Synthetic
                materials prioritized for cost.
              </li>
            </ul>
          </div>

          <div className="space-y-6">
            <h2 className="text-2xl font-semibold text-gray-900">
              Aura's Vintage Pricing Matrix
            </h2>
            <p className="text-gray-600 leading-relaxed">
              We look at vintage as a commodity. Every piece in our collection
              is priced based on a matrix of rarity, condition, and historical
              significance.
            </p>
            <div className="bg-purple-900 p-6 rounded-2xl shadow-lg shadow-purple-900/20 text-white">
              <div className="flex items-center gap-2 text-purple-300 text-sm mb-2 font-mono">
                MATRIX
              </div>
              <p className="text-lg font-medium">
                Historical Rarity × Condition Grade + Restoration Effort = Aura
                Price
              </p>
            </div>
            <ul className="space-y-3">
              <li className="flex gap-3 text-gray-600">
                <Check className="w-5 h-5 text-purple-600 shrink-0" /> True
                1-of-1 scarcity.
              </li>
              <li className="flex gap-3 text-gray-600">
                <Check className="w-5 h-5 text-purple-600 shrink-0" /> Price
                reflects heavy-weight, natural fibers.
              </li>
              <li className="flex gap-3 text-gray-600">
                <Check className="w-5 h-5 text-purple-600 shrink-0" /> Includes
                cost of professional laundering and repair.
              </li>
            </ul>
          </div>
        </div>

        <div className="text-center mb-12">
          <h2 className="text-3xl font-semibold text-gray-900 mb-4">
            Our Condition Grading Scale
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We strictly grade every item before pricing it. We prefer to
            under-promise and over-deliver when it comes to the quality of our
            vintage.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {tiers.map((tier, idx) => (
            <div
              key={idx}
              className="bg-white p-8 rounded-3xl border border-gray-200 hover:border-purple-300 transition-colors shadow-sm flex flex-col h-full"
            >
              <div className="w-10 h-10 rounded-full bg-purple-50 text-purple-600 flex items-center justify-center font-bold mb-6">
                {idx + 1}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {tier.title}
              </h3>
              <p className="text-gray-600 mb-6 flex-1 text-sm leading-relaxed">
                {tier.desc}
              </p>
              <div className="pt-4 border-t border-gray-100 flex items-center gap-2 text-sm font-medium text-gray-900">
                <Info className="w-4 h-4 text-purple-500" />
                {tier.priceMod}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
