import React from 'react';
import { motion } from 'framer-motion';
import { FaCode, FaServer, FaDatabase, FaTools } from 'react-icons/fa';
import { useTheme } from '../context/ThemeContext';

const About = () => {
  const { isDark } = useTheme();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2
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

  const highlights = [
    {
      icon: <FaCode size={32} />,
      title: 'Frontend Development',
      description: 'React, Vue.js, TypeScript, Tailwind CSS'
    },
    {
      icon: <FaServer size={32} />,
      title: 'Backend Development',
      description: 'Node.js, Express, Python, REST APIs'
    },
    {
      icon: <FaDatabase size={32} />,
      title: 'Database Management',
      description: 'MongoDB, PostgreSQL, MySQL'
    },
    {
      icon: <FaTools size={32} />,
      title: 'Tools & DevOps',
      description: 'Git, Docker, AWS, CI/CD'
    }
  ];

  return (
    <section
      id="about"
      className={`py-20 ${isDark ? 'bg-dark' : 'bg-white'}`}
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
            About Me
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <motion.div variants={itemVariants}>
            <p className={`text-lg mb-6 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
              Motivated Computer Science student with strong interest in UI/UX design and web development.
              Skilled in HTML, CSS, JavaScript and design tools like Figma and Adobe XD.
            </p>
            <p className={`text-lg mb-6 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
              I love turning complex problems into simple, beautiful, and intuitive solutions.
              My passion lies in creating user-centered designs that not only look great but also provide exceptional user experiences.
            </p>
            <p className={`text-lg ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
              When I'm not coding or designing, you can find me exploring new design trends,
              creating wireframes and prototypes, or contributing to open-source projects.
            </p>
          </motion.div>

          <motion.div variants={itemVariants} className="grid grid-cols-2 gap-6">
            {highlights.map((highlight, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className={`p-6 rounded-xl ${isDark ? 'bg-darker' : 'bg-gray-50'}`}
              >
                <div className="text-blue-500 mb-4">{highlight.icon}</div>
                <h3 className={`text-xl font-semibold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  {highlight.title}
                </h3>
                <p className={isDark ? 'text-gray-400' : 'text-gray-600'}>
                  {highlight.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <motion.div variants={itemVariants} className={`p-8 rounded-xl ${isDark ? 'bg-darker' : 'bg-gray-50'}`}>
          <h3 className={`text-2xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>
            What I Do
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <h4 className={`text-lg font-semibold mb-2 text-blue-500`}>
                Web Development
              </h4>
              <p className={isDark ? 'text-gray-400' : 'text-gray-600'}>
                Building responsive and performant web applications using modern frameworks
              </p>
            </div>
            <div>
              <h4 className={`text-lg font-semibold mb-2 text-purple-500`}>
                API Development
              </h4>
              <p className={isDark ? 'text-gray-400' : 'text-gray-600'}>
                Creating robust and scalable RESTful APIs for web and mobile applications
              </p>
            </div>
            <div>
              <h4 className={`text-lg font-semibold mb-2 text-green-500`}>
                Database Design
              </h4>
              <p className={isDark ? 'text-gray-400' : 'text-gray-600'}>
                Designing efficient database schemas and optimizing query performance
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default About;
