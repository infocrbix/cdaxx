import { motion } from "framer-motion";
import BigHero from "../components/BigHeroCarousel";
import LearningExperience from "../components/LearningExperience";
import TrustPoints from "../components/TrustPoints";
import SmallHero from "../components/SmallHero";
import PopularCourse from "../components/PopularCourse";
// import CtaBand from "../components/CtaBand";
import ReviewsSection from "../components/ReviewsSection";
import ContactUs from "../components/ContactUs";
import usePageTitle from "../hooks/usePageTitle";

export default function HomeSections() {
  usePageTitle("");
  return (
    <div className="bg-[#d8d8d8] overflow-hidden font-body">
      {/* HERO */}
      <section className="relative">
        <motion.div
          initial={{ scale: 1.2, borderRadius: "50%" }}
          animate={{ scale: 1, borderRadius: "24px" }}
          transition={{ duration: 1.4, ease: "easeOut" }}
          className="absolute inset-0 bg-gradient-to-br from-blue-500/30 via-purple-500/30 to-pink-500/30 blur-3xl"
        />
        <div className="relative z-10">
          <BigHero />
        </div>
      </section>

      {/* TRUST POINTS */}
      <TrustPoints />

      {/* COURSES */}
      <PopularCourse />

      {/* APP EXPERIENCE */}
      <LearningExperience />
      <SmallHero />

      {/* DEMO / WEBINAR / BROCHURE */}
      {/* <CtaBand /> */}

      {/* STUDENT STORIES (shown once real reviews are added) */}
      <ReviewsSection />

      {/* CONTACT */}
      <ContactUs />
    </div>
  );
}
