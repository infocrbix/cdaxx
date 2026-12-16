import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import hero1 from "../assets/video/hero.mp4";
import { Link } from "react-router-dom";
import { SITE } from "../config/site";
import { btnLight } from "./ui";
import googlePlayLogo from "../assets/playstorelogo.png";
import appStoreLogo from "../assets/appstorelogo.png";

export default function BigHero() {
  const [visible, setVisible] = useState(false);
  const [animKey, setAnimKey] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 400);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY === 0) {
        setVisible(false);
        setTimeout(() => {
          setAnimKey((p) => p + 1);
          setVisible(true);
        }, 120);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="relative min-h-[70vh] sm:min-h-[68vh] md:min-h-[78vh] w-full overflow-hidden">
      {/* VIDEO */}
      <motion.video
        className="absolute inset-0 w-full h-full object-cover opacity-60 sm:opacity-65 md:opacity-70"
        src={hero1}
        autoPlay
        muted
        loop
        playsInline
        initial={{ scale: 1 }}
        animate={{ scale: 1.08 }}
        transition={{ duration: 20, ease: "easeOut" }}
      />

      {/* OVERLAY */}
      <div className="absolute inset-0 bg-black/40 sm:bg-black/35 md:bg-black/30" />

      {/* CONTENT */}
      <div className="relative z-10 min-h-[70vh] sm:min-h-[68vh] md:min-h-[78vh] flex items-center py-10">
        {visible && (
          <motion.div
            key={animKey}
            initial="hidden"
            animate="show"
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.18 } },
            }}
            className="max-w-7xl mx-auto px-4 sm:px-6 md:px-16 text-white"
          >
            {/* HEADING */}
            <motion.h1
              variants={{
                hidden: { opacity: 0, y: 40 },
                show: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.9, ease: "easeOut" }}
              className="text-3xl sm:text-4xl md:text-6xl font-bold mb-4 sm:mb-6 leading-tight"
            >
              Build Skills.
              <br />
              Unlock Your Potential.
            </motion.h1>

            {/* TEXT */}
            <motion.p
              variants={{
                hidden: { opacity: 0, y: 30 },
                show: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="max-w-md sm:max-w-lg text-sm sm:text-base md:text-lg text-white/90 mb-6 sm:mb-8"
            >
              Learn from industry experts. Develop practical skills. Build your
              future.
            </motion.p>

            {/* BUTTONS */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 20 },
                show: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="flex flex-wrap gap-3 sm:gap-4 items-center"
            >
              <Link to="/courses" className="inline-flex items-center justify-center rounded-full bg-blue-600 px-7 py-3 font-semibold text-white shadow-lg hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-white">
                Explore Courses
              </Link>
              <Link to="/get-started" className={btnLight}>
                Get Started
              </Link>
            </motion.div>

            {/* APP LINKS */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 20 },
                show: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="mt-6 flex flex-wrap items-center gap-3 text-sm text-white/90"
            >
              <span>Download the app</span>
              <motion.a
                href={SITE.playStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 px-3 py-1.5 bg-blue-100 hover:bg-blue-300 text-black rounded-lg"
              >
                <img src={googlePlayLogo} alt="" className="w-5 h-5" />
                <span className="font-semibold">Google Play</span>
              </motion.a>
              <motion.a
                href={SITE.appStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 px-3 py-1.5 bg-blue-100 hover:bg-blue-300 text-black rounded-lg"
              >
                <img src={appStoreLogo} alt="" className="w-5 h-5" />
                <span className="font-semibold">App Store</span>
              </motion.a>
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  );
}