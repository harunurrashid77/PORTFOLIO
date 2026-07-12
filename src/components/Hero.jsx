import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import SocialIcons from "./SocialIcons";
import profile from "../assets/images/profile.png";

function Hero() {
  return (
    <section className="min-h-screen bg-gradient-to-r from-slate-950 via-slate-900 to-slate-800 flex items-center">

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">

        {/* Left Side */}

        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >

          <p className="text-blue-400 text-xl mb-4">
            👋 Hello, I'm
          </p>

          <h1 className="text-6xl font-extrabold text-white leading-tight">
            Harun Ur Rashid
          </h1>

          <div className="text-3xl font-semibold text-cyan-400 mt-6">

            <TypeAnimation
              sequence={[
                "MERN Stack Developer",
                2000,
                "Researcher",
                2000,
                "Competitive Programmer",
                2000,
              ]}
              speed={50}
              repeat={Infinity}
            />

          </div>

          <p className="text-slate-300 mt-8 text-lg leading-8 max-w-xl">

            Passionate MERN Stack Developer focused on
            building modern, scalable and responsive web
            applications with React, Express, Node.js and MongoDB.

          </p>

          <div className="flex gap-5 mt-10 flex-wrap">

            <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold transition">

              Download Resume

            </button>

            <button className="border-2 border-blue-500 text-blue-400 hover:bg-blue-600 hover:text-white px-8 py-4 rounded-xl font-semibold transition">

              Contact Me

            </button>

          </div>

          <SocialIcons />

        </motion.div>

        {/* Right Side */}

        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="flex justify-center"
        >

          <img
            src={profile}
            alt="Profile"
            className="w-96 h-96 rounded-full object-cover border-8 border-blue-500 shadow-2xl"
          />

        </motion.div>

      </div>

    </section>
  );
}

export default Hero;