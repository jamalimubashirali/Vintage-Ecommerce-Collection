import SharedHeader from "../components/SharedHeader";
import { ArrowUpRight, MapPin } from "lucide-react";

export default function Careers() {
  const jobs = [
    {
      title: "Vintage Curator & Buyer",
      role: "Creative",
      location: "Brooklyn, NY",
      type: "Full-time",
    },
    {
      title: "Store Manager",
      role: "Retail",
      location: "Brooklyn, NY",
      type: "Full-time",
    },
    {
      title: "E-commerce Operations Specialist",
      role: "Operations",
      location: "Remote (US)",
      type: "Full-time",
    },
    {
      title: "Authentication Expert",
      role: "Quality",
      location: "Brooklyn, NY",
      type: "Part-time",
    },
  ];

  return (
    <div className="sm:px-6 max-w-[1440px] mr-auto ml-auto pr-4 pb-0 pl-4">
      <SharedHeader
        title="Work with us"
        description="Join a team passionate about preserving history through fashion."
      />
      <div className="mt-16 max-w-4xl mx-auto pb-24">
        <h2 className="text-2xl font-semibold text-gray-900 mb-8">
          Open Positions
        </h2>
        <div className="flex flex-col gap-4">
          {jobs.map((job, idx) => (
            <a
              key={idx}
              href="#"
              className="flex flex-col sm:flex-row sm:items-center justify-between p-6 rounded-2xl border border-gray-100 bg-white hover:border-purple-200 hover:shadow-lg hover:shadow-purple-900/5 transition-all group"
            >
              <div>
                <h3 className="text-xl font-medium text-gray-900 group-hover:text-purple-600 transition-colors">
                  {job.title}
                </h3>
                <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                  <span className="bg-gray-100 px-2.5 py-1 rounded-full text-gray-700 font-medium">
                    {job.role}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    {job.location}
                  </span>
                  <span>{job.type}</span>
                </div>
              </div>
              <div className="mt-4 sm:mt-0 w-10 h-10 rounded-full bg-gray-50 border border-gray-100 flex items-center justify-center text-gray-400 group-hover:bg-purple-50 group-hover:text-purple-600 group-hover:border-purple-200 transition-all">
                <ArrowUpRight className="w-5 h-5" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
