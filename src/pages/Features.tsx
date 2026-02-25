import SharedHeader from "../components/SharedHeader";
import SearchBar from "../components/SearchBar";
import { Search, Tag, Droplets, Wrench, ShieldCheck, Box } from "lucide-react";

export default function Features() {
  const steps = [
    {
      icon: Search,
      title: "1. Global Sourcing",
      desc: "Our buyers travel to deadstock warehouses, private estate sales, and textile recycling centers across North America, Europe, and Japan.",
    },
    {
      icon: Droplets,
      title: "2. Eco-Laundering",
      desc: "Every garment is dry-cleaned or ozone-treated to remove 30+ years of dust while preserving the integrity of the natural fibers.",
    },
    {
      icon: Wrench,
      title: "3. Professional Repair",
      desc: "Our in-house tailors fix broken zippers, reinforce thinning denim, and re-stitch loose buttons using period-accurate hardware and thread.",
    },
    {
      icon: ShieldCheck,
      title: "4. Authentication",
      desc: "We cross-reference tags, wash labels, union codes (RN#), and hardware against our massive repository of historical brand data.",
    },
    {
      icon: Box,
      title: "5. Archiving",
      desc: "Items are measured down to the centimeter, photographed under daylight-balanced studio lighting, and stored in a climate-controlled facility.",
    },
  ];

  return (
    <div className="sm:px-6 max-w-[1440px] mr-auto ml-auto pr-4 pb-0 pl-4">
      <SharedHeader
        title="Our Quality Standards"
        description="The rigorous 5-step process behind every Aura garment."
      />

      <div className="-mt-16 mb-20 relative z-20">
        <SearchBar placeholder="Search quality steps, authentication methods..." />
      </div>

      <div className="max-w-4xl mx-auto pb-24">
        {/* Timeline Process */}
        <div className="relative border-l-2 border-gray-100 ml-6 md:ml-12 pl-8 md:pl-16 space-y-16 py-8">
          {steps.map((step, idx) => (
            <div key={idx} className="relative group">
              {/* Node */}
              <div className="absolute -left-[45px] md:-left-[85px] w-12 h-12 bg-white border-2 border-gray-200 group-hover:border-purple-500 rounded-full flex items-center justify-center transition-colors shadow-sm">
                <step.icon className="w-5 h-5 text-gray-500 group-hover:text-purple-600 transition-colors" />
              </div>

              <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-purple-900/5 transition-all">
                <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                  {step.title}
                </h3>
                <p className="text-gray-600 text-lg leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Counterfeits Warning */}
        <div className="mt-24 bg-red-50/50 rounded-[40px] p-10 md:p-16 border border-red-100 text-center">
          <div className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <Tag className="w-8 h-8" />
          </div>
          <h2 className="text-3xl font-semibold text-gray-900 mb-4">
            Zero Tolerance for Bootlegs
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
            The vintage market has unfortunately seen a massive rise in
            high-quality reproductions and 90s bootlegs. While some vintage
            bootlegs have cultural value, we strictly categorize and label them
            as such. When you buy a tagged designer piece from Aura, it is 100%
            genuine, backed by our lifetime authenticity guarantee.
          </p>
        </div>
      </div>
    </div>
  );
}
