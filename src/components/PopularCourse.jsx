
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

import java from "../assets/course/JAVA.png";
import python from "../assets/course/PYTHON.png";
import flutter from "../assets/course/FLUTTER.png";
import UiUx from "../assets/course/UiUx.jpg";
import AiMl from "../assets/course/AiMll.png";
import SQL from "../assets/course/SQL.png";
import ReactLogo from "../assets/course/REACT.png";

export default function PopularCourse() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [activeCard, setActiveCard] = useState(null);
  const [cardsPerView, setCardsPerView] = useState(3);
  const [animate, setAnimate] = useState(true);

  // Course data
  const courses = [
    { name: "UI / UX", logo: UiUx },
    { name: "AI / ML", logo: AiMl },
    { name: "Java", logo: java },
    { name: "Python", logo: python },
    { name: "Flutter", logo: flutter },
    { name: "SQL", logo: SQL },
    { name: "React", logo: ReactLogo },
  ];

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
  }, [index, courses.length]);

  // App download link
  const getDownloadLink = () => {
    const ua = navigator.userAgent.toLowerCase();

    if (
      ua.includes("iphone") ||
      ua.includes("ipad") ||
      ua.includes("ipod") ||
      ua.includes("macintosh") ||
      ua.includes("mac os")
    ) {
      return "https://apps.apple.com";
    }

    return "https://play.google.com/store";
  };

  return (
    <section className="py-24 bg-blue-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">

        {/* Heading */}
        <h2 className="text-4xl font-bold text-center mb-12">
          Our Popular Courses
        </h2>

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

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          window.open(
                            getDownloadLink(),
                            "_blank",
                            "noopener,noreferrer"
                          );
                        }}
                        className="bg-white text-black px-5 py-2 rounded-lg shadow hover:scale-105 transition"
                      >
                        Download App
                      </button>

                    </div>

                  </motion.div>
                </div>
              </div>
            ))}
          </motion.div>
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
