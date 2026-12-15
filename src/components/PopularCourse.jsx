
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

import { Link } from "react-router-dom";
import { courses } from "../data/courses";
import { useEnquiry } from "../context/EnquiryContext";
import { btnOutline, btnPrimary } from "./ui";

export default function PopularCourse() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [activeCard, setActiveCard] = useState(null);
  const [cardsPerView, setCardsPerView] = useState(3);
  const [animate, setAnimate] = useState(true);
  const { openEnquiry } = useEnquiry();

  // Responsive cards
  useEffect(() => {
    const updateCardsPerView = () => {
      if (window.innerWidth < 640) {
        setCardsPerView(1);
      } else if (window.innerWidth < 1024) {
        setCardsPerView(2);
      } else {
        setCardsPerView(3);
      }
    };

    updateCardsPerView();

    window.addEventListener("resize", updateCardsPerView);

    return () => {
      window.removeEventListener("resize", updateCardsPerView);
    };
  }, []);

  // Duplicate courses for seamless carousel
  const extendedCourses = [...courses, ...courses];

  // Automatic slide
  useEffect(() => {
    if (paused) return;

    const timer = setInterval(() => {
      setIndex((prev) => prev + 1);
    }, 2500);

    return () => clearInterval(timer);
  }, [paused]);

  // Seamless carousel reset
  useEffect(() => {
    if (index >= courses.length) {
      const timeout = setTimeout(() => {
        setAnimate(false);
        setIndex(0);
      }, 600);

      return () => clearTimeout(timeout);
    } else {
      setAnimate(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

  return (
    <section className="py-24 bg-blue-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">

        {/* Heading */}
        <h2 className="text-4xl font-bold text-center mb-3 font-heading">
          Our Popular Courses
        </h2>
        <p className="text-center text-gray-600 mb-12">
          Hover or tap a course to see details, or open the full catalogue.
        </p>

        {/* Carousel */}
        <div className="overflow-hidden">
          <motion.div
            className="flex"
            animate={{
              x: `-${index * (100 / cardsPerView)}%`,
            }}
            transition={
              animate
                ? { duration: 0.6, ease: "easeInOut" }
                : { duration: 0 }
            }
          >
            {extendedCourses.map((course, i) => (
              <div
                key={i}
                className="w-full sm:w-1/2 lg:w-1/3 px-4 shrink-0"

                onMouseEnter={() => {
                  setPaused(true);
                  setActiveCard(i);
                }}

                onMouseLeave={() => {
                  setPaused(false);
                  setActiveCard(null);
                }}

                onClick={() => {
                  if (window.innerWidth < 1024) {
                    if (activeCard === i) {
                      setActiveCard(null);
                      setPaused(false);
                    } else {
                      setActiveCard(i);
                      setPaused(true);
                    }
                  }
                }}
              >
                <div className="h-64 perspective">

                  <motion.div
                    className="relative w-full h-full"
                    animate={{
                      rotateY: activeCard === i ? 180 : 0,
                    }}
                    transition={{ duration: 0.7 }}
                    style={{
                      transformStyle: "preserve-3d",
                    }}
                  >

                    {/* FRONT SIDE */}
                    <div
                      className="absolute inset-0 bg-white rounded-2xl flex flex-col items-center justify-center shadow-sm hover:shadow-lg transition-shadow"
                      style={{
                        backfaceVisibility: "hidden",
                      }}
                    >

                      {/* FIXED IMAGE */}
                      <img
                        src={course.logo}
                        alt={course.name}
                        className="w-32 h-32 object-contain mb-3"
                        loading="lazy"
                      />

                      <h3 className="font-semibold text-xl">
                        {course.name}
                      </h3>

                    </div>

                    {/* BACK SIDE */}
                    <div
                      className="absolute inset-0 bg-blue-500 text-white rounded-2xl flex flex-col items-center justify-center gap-4 shadow-lg"
                      style={{
                        backfaceVisibility: "hidden",
                        transform: "rotateY(180deg)",
                      }}
                    >

                      <h3 className="text-2xl font-bold">
                        {course.name}
                      </h3>

                      <p className="text-sm text-center px-4">
                        Beginner to Advanced
                        <br />
                        Live Projects • Certificate
                      </p>

                      <div className="flex gap-2">
                        <Link
                          to={`/courses/${course.slug}`}
                          onClick={(e) => e.stopPropagation()}
                          className="bg-white text-blue-700 font-semibold px-4 py-2 rounded-lg shadow hover:scale-105 transition"
                        >
                          View details
                        </Link>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            openEnquiry("enquiry", course.name);
                          }}
                          className="border border-white text-white font-semibold px-4 py-2 rounded-lg hover:bg-white/10 transition"
                        >
                          Enquire
                        </button>
                      </div>

                    </div>

                  </motion.div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        <div className="mt-12 flex flex-wrap justify-center gap-3">
          <Link to="/courses" className={btnPrimary}>View all courses</Link>
          <Link to="/courses#compare" className={btnOutline}>Compare courses</Link>
        </div>

      </div>

      {/* CSS */}
      <style>{`
        .perspective {
          perspective: 1200px;
        }
      `}</style>
    </section>
  );
}
