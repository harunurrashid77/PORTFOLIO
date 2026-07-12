import { motion } from "framer-motion";
import { FaUserGraduate, FaCode, FaFlask } from "react-icons/fa";

function AboutPreview() {
  return (
    <section className="bg-slate-100 py-24">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-4xl font-bold text-slate-900">
            About Me
          </h2>

          <div className="w-24 h-1 bg-blue-600 mx-auto mt-4 rounded-full"></div>

          <p className="mt-6 text-slate-600 max-w-3xl mx-auto leading-8 text-lg">
            I'm a passionate MERN Stack Developer and Research Enthusiast who
            enjoys building responsive web applications, solving programming
            problems, and conducting research in engineering and technology.
          </p>
        </motion.div>

        {/* Content */}
        <div className="grid lg:grid-cols-2 gap-14 mt-16">

          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >

            <h3 className="text-3xl font-bold text-slate-800 mb-6">
              Who Am I?
            </h3>

            <p className="text-slate-600 leading-8 mb-5">
              Hello! I'm <span className="font-semibold text-blue-600">
              Harun
              </span>, a passionate full-stack web developer specializing in
              React, Node.js, Express.js, and MongoDB.
            </p>

            <p className="text-slate-600 leading-8 mb-5">
              I enjoy transforming ideas into modern web applications with
              clean UI, scalable backend architecture, and responsive designs.
            </p>

            <p className="text-slate-600 leading-8">
              Besides development, I actively participate in competitive
              programming, research, and continuous learning.
            </p>

            <button className="mt-8 bg-blue-600 hover:bg-blue-700 text-white px-7 py-3 rounded-lg font-semibold transition">
              Download Resume
            </button>

          </motion.div>

          {/* Right */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="grid gap-6"
          >

            {/* Card 1 */}
            <div className="bg-white rounded-xl shadow-lg p-6 flex gap-5">

              <div className="text-blue-600 text-4xl">
                <FaUserGraduate />
              </div>

              <div>
                <h4 className="text-xl font-bold">
                  Education
                </h4>

                <p className="text-slate-600 mt-2">
                  B.Sc. in Leather Engineering,
                  Khulna University of Engineering & Technology (KUET).
                </p>
              </div>

            </div>

            {/* Card 2 */}

            <div className="bg-white rounded-xl shadow-lg p-6 flex gap-5">

              <div className="text-green-600 text-4xl">
                <FaCode />
              </div>

              <div>

                <h4 className="text-xl font-bold">
                  Development
                </h4>

                <p className="text-slate-600 mt-2">
                  Experienced in React, Express.js,
                  Node.js, MongoDB, Tailwind CSS,
                  JavaScript and REST APIs.
                </p>

              </div>

            </div>

          </motion.div>

        </div>

        {/* Statistics */}

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20"
        >

          <div className="bg-white shadow-lg rounded-xl py-8 text-center">

            <h3 className="text-4xl font-bold text-blue-600">
              2
            </h3>

            <p className="mt-2 text-slate-600">
              Projects
            </p>

          </div>

          <div className="bg-white shadow-lg rounded-xl py-8 text-center">

            <h3 className="text-4xl font-bold text-blue-600">
              2
            </h3>

            <p className="mt-2 text-slate-600">
              Publications
            </p>

          </div>

          <div className="bg-white shadow-lg rounded-xl py-8 text-center">

            <h3 className="text-4xl font-bold text-blue-600">
              400+
            </h3>

            <p className="mt-2 text-slate-600">
              Problems Solved
            </p>

          </div>

          <div className="bg-white shadow-lg rounded-xl py-8 text-center">

            <h3 className="text-4xl font-bold text-blue-600">
              3+
            </h3>

            <p className="mt-2 text-slate-600">
              Years Learning
            </p>

          </div>

        </motion.div>

      </div>
    </section>
  );
}

export default AboutPreview;