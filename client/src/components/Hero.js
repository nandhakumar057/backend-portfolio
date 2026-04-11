import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaTwitter, FaArrowDown } from 'react-icons/fa';
import { useTheme } from '../context/ThemeContext';
import { Link } from 'react-scroll';

const Hero = () => {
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

  return (
    <section
      id="hero"
      className={`min-h-screen flex items-center justify-center relative overflow-hidden ${
        isDark ? 'bg-darker' : 'bg-gray-50'
      }`}
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10" />
      
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10"
      >
        <motion.div variants={itemVariants} className="mb-8">
          <div className="w-40 h-40 mx-auto rounded-full bg-gradient-to-br from-blue-500 to-purple-600 p-1">
            <div className="w-full h-full rounded-full bg-gray-300 flex items-center justify-center">
              <span className="text-6xl">👨‍💻</span>
            </div>
          </div>
        </motion.div>

        <motion.h1
          variants={itemVariants}
          className={`text-5xl md:text-7xl font-bold mb-6 ${
            isDark ? 'text-white' : 'text-gray-900'
          }`}
        >
          Hi, I'm{' '}
          <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
            Nandhakumar Thirunavukkarasu
          </span>
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className={`text-xl md:text-2xl mb-8 ${
            isDark ? 'text-gray-300' : 'text-gray-600'
          }`}
        >
          Full Stack Developer & UI/UX Designer
        </motion.p>

        <motion.p
          variants={itemVariants}
          className={`text-lg max-w-2xl mx-auto mb-12 ${
            isDark ? 'text-gray-400' : 'text-gray-500'
          }`}
        >
          I build modern, responsive web applications with a focus on user experience
          and clean code. Let's create something amazing together.
        </motion.p>

        <motion.div variants={itemVariants} className="flex justify-center space-x-6 mb-12">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className={`p-3 rounded-full transition-all duration-300 hover:scale-110 ${
              isDark
                ? 'bg-gray-800 text-white hover:bg-gray-700'
                : 'bg-gray-200 text-gray-900 hover:bg-gray-300'
            }`}
          >
            <FaGithub size={24} />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className={`p-3 rounded-full transition-all duration-300 hover:scale-110 ${
              isDark
                ? 'bg-gray-800 text-white hover:bg-gray-700'
                : 'bg-gray-200 text-gray-900 hover:bg-gray-300'
            }`}
          >
            <FaLinkedin size={24} />
          </a>
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className={`p-3 rounded-full transition-all duration-300 hover:scale-110 ${
              isDark
                ? 'bg-gray-800 text-white hover:bg-gray-700'
                : 'bg-gray-200 text-gray-900 hover:bg-gray-300'
            }`}
          >
            <FaTwitter size={24} />
          </a>
        </motion.div>

        <motion.div variants={itemVariants} className="flex justify-center space-x-4">
          <Link
            to="projects"
            smooth={true}
            duration={500}
            className="px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full font-semibold hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300 cursor-pointer"
          >
            View My Work
          </Link>
          <Link
            to="contact"
            smooth={true}
            duration={500}
            className={`px-8 py-3 rounded-full font-semibold transition-all duration-300 cursor-pointer ${
              isDark
                ? 'border-2 border-white text-white hover:bg-white hover:text-gray-900'
                : 'border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white'
            }`}
          >
            Contact Me
          </Link>
        </motion.div>
      </motion.div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <Link to="about" smooth={true} duration={500} className="cursor-pointer">
          <FaArrowDown className={`${isDark ? 'text-white' : 'text-gray-900'}`} size={24} />
        </Link>
      </motion.div>
    </section>
  );
};

export default Hero;
