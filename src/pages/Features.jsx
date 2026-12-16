
import { motion } from "framer-motion";
import {
  Phone,
  MessageCircle,
  Users,
  Radio,
  Bot,
  Camera,
  ShieldCheck,
  Lock,
} from "lucide-react";

const features = [
  {
    icon: Phone,
    title: "Calling",
    desc: "Stay connected with instructors through voice and video communication.",
  },
  {
    icon: MessageCircle,
    title: "Messaging",
    desc: "Communicate easily, ask questions, and share learning updates.",
  },
  {
    icon: Users,
    title: "Groups",
    desc: "Collaborate with fellow learners through interactive discussions.",
  },
  {
    icon: Radio,
    title: "Multiple Courses",
    desc: "Explore multiple courses and learn different subjects.",
  },
  {
    icon: Bot,
    title: "ChatBot AI",
    desc: "Get instant assistance with AI-powered learning support.",
  },
  {
    icon: Camera,
    title: "Progress",
    desc: "Track your learning journey and monitor achievements.",
  },
  {
    icon: ShieldCheck,
    title: "Security",
    desc: "Enjoy a secure learning experience with data protection.",
  },
  {
    icon: Lock,
    title: "Course Lock",
    desc: "Complete each video lesson to unlock the next lesson.",
  },
];

export default function Features() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-blue-50 via-white to-blue-50 px-4 py-20">

      {/* Background */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-blue-200/30 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-blue-200/30 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block bg-blue-100 text-blue-600 px-5 py-2 rounded-full text-sm font-semibold mb-5">
            OUR FEATURES
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900">
            Everything You Need for
            <span className="block text-blue-600 mt-2">
              Better Learning
            </span>
          </h2>

          <p className="mt-5 text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Discover powerful features designed to make your learning
            experience smarter, easier, and more interactive.
          </p>
        </motion.div>

        
{/* DESKTOP CIRCULAR LAYOUT */}
<div className="hidden lg:block relative w-full max-w-[900px] aspect-square mx-auto">

  {/* Outer Circle */}
  <div className="absolute inset-[8%] rounded-full border-2 border-dashed border-blue-200" />

  {/* Inner Circle */}
  <div className="absolute inset-[23%] rounded-full border border-blue-100" />

  {/* Center Circle */}
  <motion.div
    initial={{ scale: 0.7, opacity: 0 }}
    whileInView={{ scale: 1, opacity: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.7 }}
    className="absolute top-[330px] left-[340px] -translate-x-1/2 -translate-y-1/2 w-[230px] h-[230px] rounded-full bg-gradient-to-br from-blue-500 to-blue-700 shadow-2xl shadow-blue-500/30 flex flex-col items-center justify-center text-center p-7 z-10"
  >
    <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center mb-3">
      <Bot size={30} className="text-white" />
    </div>

    <h3 className="text-2xl font-bold text-white">
      Smart Learning
    </h3>

    <p className="text-blue-100 text-sm mt-2 leading-relaxed">
      Everything you need for a better learning experience.
    </p>
  </motion.div>

  {/* Feature Cards */}
  {features.map((item, index) => {
    const Icon = item.icon;
    const angle = (index * 45 - 90) * (Math.PI / 180);

    const x = 50 + Math.cos(angle) * 36;
    const y = 50 + Math.sin(angle) * 36;

    return (
      <div
        key={item.title}
        className="absolute w-[210px]"
        style={{
          left: `${x}%`,
          top: `${y}%`,
          transform: "translate(-50%, -50%)",
        }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.5,
            delay: index * 0.08,
          }}
          whileHover={{ scale: 1.06, y: -6 }}
          className="w-full min-h-[185px] bg-white border border-blue-100 rounded-3xl shadow-md hover:shadow-xl hover:shadow-blue-500/15 hover:border-blue-300 p-5 flex flex-col items-center justify-center text-center transition-colors duration-300"
        >
          <div className="w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center mb-3 shadow-lg shadow-blue-500/20">
            <Icon size={23} className="text-white" />
          </div>

          <h3 className="font-bold text-gray-900 text-base mb-2">
            {item.title}
          </h3>

          <p className="text-gray-500 text-xs leading-relaxed">
            {item.desc}
          </p>
        </motion.div>
      </div>
    );
  })}
</div>


        {/* MOBILE AND TABLET GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:hidden gap-5 max-w-3xl mx-auto">

          {features.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.07,
                }}
                whileHover={{ y: -6 }}
                className="bg-white border border-blue-100 rounded-3xl p-6 text-center shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <div className="w-14 h-14 mx-auto rounded-full bg-blue-500 flex items-center justify-center mb-4">
                  <Icon size={24} className="text-white" />
                </div>

                <h3 className="font-bold text-gray-900 text-lg mb-2">
                  {item.title}
                </h3>

                <p className="text-gray-500 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
