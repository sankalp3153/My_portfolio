import React from 'react'
import { motion } from 'framer-motion'
import { Heart, Code, Terminal, Github, Linkedin, Mail, ArrowUp } from 'lucide-react'

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const quickLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Education', href: '#education' },
    { name: 'Contact', href: '#contact' },
  ]

  const socialLinks = [
    { icon: Github, href: 'https://github.com/sankalp3153', label: 'GitHub' },
    { icon: Linkedin, href: 'https://www.linkedin.com/in/sankalp-dev-1918a424b/', label: 'LinkedIn' },
    { icon: Mail, href: 'mailto:sankalpdev6@gmail.com', label: 'Email' },
  ]

  return (
    <footer className="bg-dark-bg border-t border-cyber-blue/20">
      <div className="container mx-auto px-6 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="md:col-span-2">
            <motion.div
              className="flex items-center space-x-2 mb-4"
              whileHover={{ scale: 1.05 }}
            >
              <div className="relative">
                <Terminal className="w-8 h-8 text-cyber-blue" />
                <Code className="w-4 h-4 text-cyber-purple absolute -bottom-1 -right-1" />
              </div>
              <span className="text-2xl font-bold glow-text">Sankalp.dev</span>
            </motion.div>
            <p className="text-gray-400 mb-6 leading-relaxed max-w-md">
              Full Stack Developer passionate about creating innovative web applications 
              and exploring cutting-edge technologies. Always learning, always building.
            </p>
            <div className="flex items-center space-x-2 text-gray-400">
              <span>Made with</span>
              <Heart className="w-4 h-4 text-red-500 animate-pulse" />
              <span>and</span>
              <Code className="w-4 h-4 text-cyber-blue" />
              <span>by Sankalp Dev</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <motion.a
                    href={link.href}
                    className="text-gray-400 hover:text-cyber-blue transition-colors duration-300"
                    whileHover={{ x: 5 }}
                  >
                    {link.name}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Connect</h3>
            <div className="space-y-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-3 text-gray-400 hover:text-cyber-blue transition-colors duration-300"
                  whileHover={{ x: 5 }}
                >
                  <social.icon className="w-5 h-5" />
                  <span>{social.label}</span>
                </motion.a>
              ))}
            </div>
            
            {/* Current Status */}
            <div className="mt-6 p-3 cyber-border rounded-lg">
              <div className="flex items-center space-x-2 mb-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-green-400 text-sm font-semibold">Available for Work</span>
              </div>
              <p className="text-gray-400 text-xs">
                Open to internships and full-time opportunities
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-700 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="text-gray-400 text-sm mb-4 md:mb-0">
            <p>&copy; 2024 Sankalp Dev. All rights reserved.</p>
            <p className="mt-1">Built with React, TypeScript, Tailwind CSS & Framer Motion</p>
          </div>
          
          {/* Back to Top */}
          <motion.button
            onClick={scrollToTop}
            className="flex items-center space-x-2 px-4 py-2 cyber-border rounded-lg hover:bg-cyber-blue/10 transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <ArrowUp className="w-4 h-4 text-cyber-blue" />
            <span className="text-cyber-blue">Back to Top</span>
          </motion.button>
        </div>

        {/* Tech Stack Credits */}
        <div className="mt-6 text-center">
          <div className="flex flex-wrap justify-center gap-2 text-xs text-gray-500">
            <span>React</span>
            <span>•</span>
            <span>TypeScript</span>
            <span>•</span>
            <span>Tailwind CSS</span>
            <span>•</span>
            <span>Framer Motion</span>
            <span>•</span>
            <span>Vite</span>
            <span>•</span>
            <span>Lucide Icons</span>
          </div>
        </div>
      </div>

      {/* Background Effects */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyber-blue to-transparent opacity-50"></div>
    </footer>
  )
}

export default Footer
