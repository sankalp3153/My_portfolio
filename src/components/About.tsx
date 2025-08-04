import React from 'react'
import { motion } from 'framer-motion'
import { User, MapPin, Phone, Mail, Calendar } from 'lucide-react'

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  }

  const personalInfo = [
    { icon: MapPin, label: 'Location', value: 'Varanasi, Uttar Pradesh, India' },
    { icon: Phone, label: 'Phone', value: '+91 6307215367' },
    { icon: Mail, label: 'Email', value: 'sankalpdev6@gmail.com' },
    { icon: Calendar, label: 'Age', value: '21 years old' },
  ]

  return (
    <section id="about" className="py-20 px-6">
      <div className="container mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="glow-text">About Me</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-400 mx-auto"></div>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Image and Stats */}
            <motion.div variants={itemVariants} className="space-y-8">
              {/* Profile Image */}
              <div className="relative mx-auto lg:mx-0 w-80 h-80">
                <div className="border border-cyan-500/30 bg-gray-800/50 backdrop-blur-sm rounded-2xl p-4 h-full flex items-center justify-center overflow-hidden">
                  <img
                    src="/profile-image.jpeg"
                    alt="Sankalp Dev Profile"
                    className="w-full h-full object-cover rounded-xl"
                  />
                </div>
                <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-r from-cyan-400 to-purple-400 rounded-full opacity-20 animate-pulse"></div>
                <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-gradient-to-r from-purple-400 to-green-400 rounded-full opacity-20 animate-pulse delay-1000"></div>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 gap-4">
                <div className="tech-card text-center">
                  <div className="text-2xl font-bold text-cyan-400">3+</div>
                  <div className="text-sm text-gray-400">Years Coding</div>
                </div>
                <div className="tech-card text-center">
                  <div className="text-2xl font-bold text-purple-400">10+</div>
                  <div className="text-sm text-gray-400">Projects</div>
                </div>
                <div className="tech-card text-center">
                  <div className="text-2xl font-bold text-green-400">200+</div>
                  <div className="text-sm text-gray-400">Active Users</div>
                </div>
                <div className="tech-card text-center">
                  <div className="text-2xl font-bold text-cyan-400">4+</div>
                  <div className="text-sm text-gray-400">Certifications</div>
                </div>
              </div>
            </motion.div>

            {/* Right Column - About Content */}
            <motion.div variants={itemVariants} className="space-y-6">
              <div className="space-y-4">
                <h3 className="text-2xl font-semibold text-cyan-400">
                  Passionate Developer & Problem Solver
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  I'm a Computer Science Engineering student at Galgotias University with a passion for 
                  creating innovative web applications and exploring cutting-edge technologies. My journey 
                  in tech started with curiosity and has evolved into a deep commitment to building 
                  scalable, user-centric solutions.
                </p>
                <p className="text-gray-300 leading-relaxed">
                  With experience in full-stack development, cloud computing, and DevOps practices, 
                  I enjoy tackling complex challenges and turning ideas into reality. I'm particularly 
                  interested in the intersection of technology and user experience, always striving to 
                  create applications that are both powerful and intuitive.
                </p>
              </div>

              {/* Personal Information */}
              <div className="space-y-4">
                <h4 className="text-xl font-semibold text-cyber-purple">Personal Information</h4>
                <div className="grid gap-3">
                  {personalInfo.map(({ icon: Icon, label, value }) => (
                    <div key={label} className="flex items-center space-x-3">
                      <Icon className="w-5 h-5 text-cyan-400" />
                      <span className="text-gray-400 min-w-[80px]">{label}:</span>
                      <span className="text-white">{value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Soft Skills */}
              <div className="space-y-4">
                <h4 className="text-xl font-semibold text-green-400">Core Strengths</h4>
                <div className="flex flex-wrap gap-2">
                  {[
                    'Deep Research & Analytical Thinking',
                    'Public Speaking & Communication',
                    'Team Collaboration',
                    'Leadership & Execution',
                    'Growth Mindset',
                    'Problem Solving'
                  ].map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 bg-cyan-500/10 border border-cyan-500/30 rounded-full text-sm text-cyan-400"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default About
