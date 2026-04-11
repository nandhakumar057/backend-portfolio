import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaTwitter, FaHeart } from 'react-icons/fa';
import { useTheme } from '../context/ThemeContext';

const Footer = () => {
  const { isDark } = useTheme();

  return (
    <footer className={`py-8 ${isDark ? 'bg-darker' : 'bg-gray-900'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-center md:text-left"
          >
            <p className="text-white font-semibold mb-2">John Doe</p>
            <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-400'}`}>
              Full Stack Developer
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="flex space-x-6"
          >
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors duration-200"
            >
              <FaGithub size={24} />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors duration-200"
            >
              <FaLinkedin size={24} />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors duration-200"
            >
              <FaTwitter size={24} />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-center md:text-right"
          >
            <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-400'}`}>
              © {new Date().getFullYear()} John Doe. All rights reserved.
            </p>
            <p className={`text-sm flex items-center justify-center md:justify-end mt-1 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
              Made with <FaHeart className="mx-1 text-red-500" /> using React
            </p>
          </motion.div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
