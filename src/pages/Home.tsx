import { useEffect } from "react";
import Hero from "../components/Hero";
import Popular from "../components/Popular";
import CollectionsSection from "../components/CollectionsSection";
import ActionBanner from "../components/ActionBanner";
import FeaturesSection from "../components/FeaturesSection";
import BlogSection from "../components/BlogSection";
import Testimonial from "../components/Testimonial";

export default function Home() {
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    document
      .querySelectorAll(".reveal-on-scroll")
      .forEach((el) => observer.observe(el));

    // Cleanup
    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div className="sm:px-6 max-w-[1440px] mr-auto ml-auto pr-4 pb-0 pl-4">
      <Hero />
      <Popular />
      <CollectionsSection />
      <ActionBanner />
      <FeaturesSection />
      <BlogSection />
      <Testimonial />
    </div>
  );
}
