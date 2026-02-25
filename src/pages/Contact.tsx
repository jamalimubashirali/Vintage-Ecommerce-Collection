import SharedHeader from "../components/SharedHeader";
import { Mail, MapPin } from "lucide-react";

export default function Contact() {
  return (
    <div className="sm:px-6 max-w-[1440px] mr-auto ml-auto pr-4 pb-0 pl-4">
      <SharedHeader
        title="Get in touch"
        description="We'd love to hear from you."
      />
      <div className="mt-16 max-w-5xl mx-auto pb-24 grid grid-cols-1 md:grid-cols-2 gap-16">
        {/* Contact Info */}
        <div className="flex flex-col gap-8">
          <div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-2">
              Contact Information
            </h3>
            <p className="text-gray-600">
              Have a question about a sizing on a vintage piece or want to track
              your order? Drop us a line.
            </p>
          </div>

          <div className="flex gap-4 items-start">
            <div className="w-12 h-12 bg-purple-50 rounded-full flex items-center justify-center text-purple-600 flex-shrink-0">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 text-lg">Email us</h4>
              <p className="text-gray-500 mb-1">
                Our team is typically replies within 24 hours.
              </p>
              <a
                href="mailto:hello@aura.store"
                className="text-purple-600 hover:underline font-medium"
              >
                hello@aura.store
              </a>
            </div>
          </div>

          <div className="flex gap-4 items-start">
            <div className="w-12 h-12 bg-purple-50 rounded-full flex items-center justify-center text-purple-600 flex-shrink-0">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 text-lg">
                Flagship Store
              </h4>
              <p className="text-gray-500 mb-1">
                Come try on our collection in person.
              </p>
              <p className="text-gray-900 font-medium">
                124 Vintage Avenue,
                <br />
                Brooklyn, NY 11211
              </p>
              <p className="text-gray-500 mt-2 text-sm">Mon-Sun: 10AM - 8PM</p>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-white p-8 rounded-3xl shadow-xl shadow-purple-900/5 ring-1 ring-black/5">
          <form className="flex flex-col gap-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="first-name"
                  className="text-sm font-medium text-gray-700"
                >
                  First name
                </label>
                <input
                  type="text"
                  id="first-name"
                  className="px-4 py-3 rounded-xl bg-gray-50 border-none focus:ring-2 focus:ring-purple-500 outline-none transition-shadow"
                  placeholder="Jane"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="last-name"
                  className="text-sm font-medium text-gray-700"
                >
                  Last name
                </label>
                <input
                  type="text"
                  id="last-name"
                  className="px-4 py-3 rounded-xl bg-gray-50 border-none focus:ring-2 focus:ring-purple-500 outline-none transition-shadow"
                  placeholder="Doe"
                />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <label
                htmlFor="email"
                className="text-sm font-medium text-gray-700"
              >
                Email address
              </label>
              <input
                type="email"
                id="email"
                className="px-4 py-3 rounded-xl bg-gray-50 border-none focus:ring-2 focus:ring-purple-500 outline-none transition-shadow"
                placeholder="jane@example.com"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label
                htmlFor="message"
                className="text-sm font-medium text-gray-700"
              >
                Message
              </label>
              <textarea
                id="message"
                rows={4}
                className="px-4 py-3 rounded-xl bg-gray-50 border-none focus:ring-2 focus:ring-purple-500 outline-none transition-shadow resize-none"
                placeholder="How can we help?"
              ></textarea>
            </div>
            <button
              type="button"
              className="bg-black hover:bg-gray-800 text-white font-medium py-3 rounded-xl mt-2 transition-colors"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
