import { motion } from "framer-motion";
import { skillCategories } from "../data/skillsData";

function SkillsPreview() {
  return (
    <section className="py-24 bg-gradient-to-b from-white to-slate-100">

      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >

          <h2 className="text-5xl font-bold bg-gray-500">

            MY SKILLS

          </h2>

          <div className="w-28 h-1 bg-blue-600 rounded-full mx-auto mt-4"></div>

          <p className="text-slate-600 mt-6 max-w-2xl mx-auto text-lg">

            Technologies and tools I use for designing,
            developing and deploying modern web applications.

          </p>

        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10">

          {skillCategories.map((category, index) => (

            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: .6, delay: index * .15 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl shadow-xl p-8 hover:-translate-y-2 transition duration-300"
            >

              <h3 className="text-2xl font-bold text-blue-600 mb-8">

                {category.title}

              </h3>

              <div className="grid grid-cols-2 gap-5">

                {category.skills.map((skill) => {

                  const Icon = skill.icon;

                  return (

                    <div
                      key={skill.name}
                      className="flex items-center gap-4 bg-blue-300 rounded-xl p-4 hover:bg-blue-500 transition"
                    >

                      <Icon className={`text-4xl ${skill.color}`} />

                      <span className="font-semibold">

                        {skill.name}

                      </span>

                    </div>

                  );

                })}

              </div>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default SkillsPreview;