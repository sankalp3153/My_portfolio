import React from 'react'
import { motion } from 'framer-motion'
import { GraduationCap, Calendar, MapPin, Award } from 'lucide-react'

const Education = () => {
  const educationData = [
    {
      degree: 'B.Tech in Computer Science and Engineering',
      institution: 'Galgotias University',
      location: 'Greater Noida, Uttar Pradesh, India',
      period: '2023 - 2026',
      status: 'Second Year onwards',
      description: 'Currently pursuing advanced coursework in software engineering, data structures, algorithms, and modern web technologies.',
      highlights: [
        'Focus on Full Stack Development',
        'Advanced Data Structures & Algorithms',
        'Software Engineering Principles',
        'Database Management Systems'
      ],
      color: 'cyber-blue'
    },
    {
      degree: 'B.Tech in Computer Science and Engineering',
      institution: 'Graphic Era Hill University',
      location: 'Bhimtal, Uttarakhand, India',
      period: '2022 - 2023',
      status: 'First Year',
      description: 'Completed foundational coursework in computer science fundamentals and programming concepts.',
      highlights: [
        'Programming Fundamentals',
        'Mathematics for Computer Science',
        'Computer Organization',
        'Basic Web Development'
      ],
      color: 'cyber-purple'
    },
    {
      degree: 'Intermediate (Senior Secondary)',
      institution: 'Sant Atulanand Convent School',
      location: 'Varanasi, Uttar Pradesh, India',
      period: '2021',
      status: 'Completed',
      description: 'Completed higher secondary education with focus on Science stream.',
      highlights: [
        'Science Stream',
        'Mathematics & Physics',
        'Computer Science',
        'Strong Academic Foundation'
      ],
      color: 'cyber-green'
    },
    {
      degree: 'Matriculation (Secondary)',
      institution: 'Sant Atulanand Convent School',
      location: 'Varanasi, Uttar Pradesh, India',
      period: '2019',
      status: 'Completed',
      description: 'Completed secondary education with excellent academic performance.',
      highlights: [
        'All Subjects',
        'Strong Foundation',
        'Academic Excellence',
        'Leadership Activities'
      ],
      color: 'cyber-blue'
    }
  ]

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
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  }

  return (
    <section id="education" className="py-20 px-6 bg-dark-card/20">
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
              <span className="glow-text">Education</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-cyber-blue to-cyber-purple mx-auto mb-6"></div>
            <p className="text-gray-400 max-w-2xl mx-auto">
              My academic journey in computer science and engineering, building a strong 
              foundation for my career in technology.
            </p>
          </motion.div>

          {/* Education Timeline */}
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyber-blue via-cyber-purple to-cyber-green"></div>

            {/* Education Items */}
            <div className="space-y-12">
              {educationData.map((edu, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="relative flex items-start space-x-8"
                >
                  {/* Timeline Dot */}
                  <div className={`relative z-10 flex-shrink-0 w-16 h-16 bg-${edu.color}/10 border-2 border-${edu.color} rounded-full flex items-center justify-center`}>
                    <GraduationCap className={`w-8 h-8 text-${edu.color}`} />
                  </div>

                  {/* Content Card */}
                  <motion.div
                    className="flex-1 tech-card"
                    whileHover={{ scale: 1.02 }}
                  >
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-white mb-1">{edu.degree}</h3>
                        <h4 className={`text-lg font-semibold text-${edu.color} mb-2`}>{edu.institution}</h4>
                      </div>
                      <div className="flex flex-col lg:items-end space-y-1">
                        <div className="flex items-center space-x-2 text-gray-400">
                          <Calendar className="w-4 h-4" />
                          <span>{edu.period}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-gray-400">
                          <MapPin className="w-4 h-4" />
                          <span className="text-sm">{edu.location}</span>
                        </div>
                      </div>
                    </div>

                    <div className="mb-4">
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold bg-${edu.color}/10 text-${edu.color} border border-${edu.color}/30`}>
                        {edu.status}
                      </span>
                    </div>

                    <p className="text-gray-300 mb-4 leading-relaxed">
                      {edu.description}
                    </p>

                    {/* Highlights */}
                    <div>
                      <h5 className="text-sm font-semibold text-gray-400 mb-2 flex items-center">
                        <Award className="w-4 h-4 mr-2" />
                        Key Highlights
                      </h5>
                      <div className="grid md:grid-cols-2 gap-2">
                        {edu.highlights.map((highlight, highlightIndex) => (
                          <div key={highlightIndex} className="flex items-center space-x-2">
                            <div className={`w-2 h-2 rounded-full bg-${edu.color}`}></div>
                            <span className="text-gray-400 text-sm">{highlight}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Current Focus */}
          <motion.div variants={itemVariants} className="mt-16 text-center">
            <div className="tech-card max-w-2xl mx-auto">
              <h3 className="text-2xl font-bold text-cyber-blue mb-4">Current Academic Focus</h3>
              <p className="text-gray-300 mb-4">
                Currently in my second year at Galgotias University, I'm diving deep into advanced 
                computer science concepts while actively working on real-world projects and 
                contributing to open-source initiatives.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                {[
                  'Advanced Algorithms',
                  'System Design',
                  'Machine Learning',
                  'Cloud Computing',
                  'DevOps Practices',
                  'Full Stack Development'
                ].map((subject) => (
                  <span
                    key={subject}
                    className="px-3 py-1 bg-cyber-blue/10 border border-cyber-blue/30 rounded-full text-sm text-cyber-blue"
                  >
                    {subject}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Education
