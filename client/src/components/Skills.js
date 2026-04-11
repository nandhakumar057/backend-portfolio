import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

const Skills = () => {
  const { isDark } = useTheme();

  const skills = [
    { name: 'HTML', level: 90, color: 'from-orange-400 to-orange-600' },
    { name: 'CSS', level: 85, color: 'from-blue-400 to-blue-600' },
    { name: 'JavaScript', level: 80, color: 'from-yellow-400 to-yellow-600' },
    { name: 'Figma', level: 85, color: 'from-purple-400 to-purple-600' },
    { name: 'Adobe XD', level: 80, color: 'from-pink-400 to-pink-600' },
    { name: 'Photoshop', level: 75, color: 'from-blue-500 to-blue-700' },
    { name: 'UI/UX Design', level: 85, color: 'from-green-400 to-green-600' },
    { name: 'Wireframing', level: 80, color: 'from-cyan-400 to-cyan-600' },
    { name: 'Prototyping', level: 75, color: 'from-teal-400 to-teal-600' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 }
    }
  };

  return (
    <section
      id="skills"
      className={`py-20 ${isDark ? 'bg-darker' : 'bg-gray-50'}`}
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <motion.div variants={itemVariants} className="text-center mb-16">
          <h2 className={`text-4xl md:text-5xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
            Skills & Technologies
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
              className={`p-6 rounded-xl ${isDark ? 'bg-dark' : 'bg-white'}`}
            >
              <div className="flex justify-between mb-2">
                <span className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  {skill.name}
                </span>
                <span className={`text-blue-500 font-semibold`}>{skill.level}%</span>
              </div>
              <div className={`h-3 rounded-full overflow-hidden ${isDark ? 'bg-gray-700' : 'bg-gray-200'}`}>
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  transition={{ duration: 1, delay: index * 0.1 }}
                  className={`h-full bg-gradient-to-r ${skill.color} rounded-full`}
                />
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          variants={itemVariants}
          className={`mt-16 p-8 rounded-xl ${isDark ? 'bg-dark' : 'bg-white'}`}
        >
          <h3 className={`text-2xl font-bold mb-6 text-center ${isDark ? 'text-white' : 'text-gray-900'}`}>
            Additional Technologies
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              'Responsive Design', 'User Research', 'Information Architecture',
              'Design Systems', 'Color Theory', 'Typography', 'Accessibility',
              'Version Control', 'Git', 'VS Code', 'Adobe Creative Suite'
            ].map((tech, index) => (
              <motion.span
                key={index}
                whileHover={{ scale: 1.1 }}
                className={`px-4 py-2 rounded-full text-sm font-medium ${
                  isDark
                    ? 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                } transition-colors duration-200`}
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Skills;
