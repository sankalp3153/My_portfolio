import React from 'react'
import { motion } from 'framer-motion'
import { Code, Database, Cloud, Settings, Cpu, Globe } from 'lucide-react'

const Skills = () => {
  // Color mapping for safe Tailwind classes
  const getColorClasses = (color: string) => {
    switch (color) {
      case 'cyber-blue':
        return {
          bg: 'bg-cyan-500/10',
          border: 'border-cyan-500/30',
          text: 'text-cyan-400',
          gradient: 'bg-gradient-to-r from-cyan-400 to-cyan-400/70'
        }
      case 'cyber-purple':
        return {
          bg: 'bg-purple-500/10',
          border: 'border-purple-500/30',
          text: 'text-purple-400',
          gradient: 'bg-gradient-to-r from-purple-400 to-purple-400/70'
        }
      case 'cyber-green':
        return {
          bg: 'bg-green-500/10',
          border: 'border-green-500/30',
          text: 'text-green-400',
          gradient: 'bg-gradient-to-r from-green-400 to-green-400/70'
        }
      default:
        return {
          bg: 'bg-gray-500/10',
          border: 'border-gray-500/30',
          text: 'text-gray-400',
          gradient: 'bg-gradient-to-r from-gray-400 to-gray-400/70'
        }
    }
  }

  const skillCategories = [
    {
      title: 'Programming Languages',
      icon: Code,
      color: 'cyber-blue',
      skills: [
        { name: 'C/C++', level: 85 },
        { name: 'Python', level: 90 },
        { name: 'JavaScript', level: 88 },
        { name: 'TypeScript', level: 75 },
      ]
    },
    {
      title: 'Web Technologies',
      icon: Globe,
      color: 'cyber-purple',
      skills: [
        { name: 'React.js', level: 90 },
        { name: 'HTML5/CSS3', level: 95 },
        { name: 'Tailwind CSS', level: 85 },
        { name: 'Bootstrap', level: 80 },
      ]
    },
    {
      title: 'Backend & Frameworks',
      icon: Settings,
      color: 'cyber-green',
      skills: [
        { name: 'Flask', level: 85 },
        { name: 'Django', level: 80 },
        { name: 'Node.js', level: 75 },
        { name: 'RESTful APIs', level: 85 },
      ]
    },
    {
      title: 'Databases',
      icon: Database,
      color: 'cyber-blue',
      skills: [
        { name: 'MongoDB', level: 85 },
        { name: 'MySQL', level: 90 },
        { name: 'PostgreSQL', level: 75 },
        { name: 'Redis', level: 70 },
      ]
    },
    {
      title: 'Cloud & DevOps',
      icon: Cloud,
      color: 'cyber-purple',
      skills: [
        { name: 'Docker', level: 80 },
        { name: 'Kubernetes', level: 70 },
        { name: 'Azure Cloud', level: 75 },
        { name: 'Git/GitHub', level: 90 },
      ]
    },
    {
      title: 'CS Fundamentals',
      icon: Cpu,
      color: 'cyber-green',
      skills: [
        { name: 'Data Structures & Algorithms', level: 85 },
        { name: 'DBMS', level: 80 },
        { name: 'Networking (TCP/IP, OSI)', level: 75 },
        { name: 'OOP', level: 90 },
      ]
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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

  return (
    <section id="skills" className="py-20 px-6 bg-dark-card/20">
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
              <span className="glow-text">Technical Skills</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-cyber-blue to-cyber-purple mx-auto mb-6"></div>
            <p className="text-gray-400 max-w-2xl mx-auto">
              A comprehensive overview of my technical expertise and proficiency levels 
              across various technologies and programming languages.
            </p>
          </motion.div>

          {/* Skills Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skillCategories.map((category, categoryIndex) => {
              const colorClasses = getColorClasses(category.color)
              return (
                <motion.div
                  key={category.title}
                  variants={itemVariants}
                  className="tech-card group"
                  whileHover={{ scale: 1.02 }}
                >
                  {/* Category Header */}
                  <div className="flex items-center space-x-3 mb-6">
                    <div className={`p-2 rounded-lg ${colorClasses.bg} border ${colorClasses.border}`}>
                      <category.icon className={`w-6 h-6 ${colorClasses.text}`} />
                    </div>
                    <h3 className="text-xl font-semibold text-white">{category.title}</h3>
                  </div>

                  {/* Skills List */}
                  <div className="space-y-4">
                    {category.skills.map((skill, skillIndex) => (
                      <div key={skill.name} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-gray-300 font-medium">{skill.name}</span>
                          <span className={`${colorClasses.text} font-semibold`}>{skill.level}%</span>
                        </div>
                        <div className="w-full bg-gray-700 rounded-full h-2">
                          <motion.div
                            className={`h-2 rounded-full ${colorClasses.gradient}`}
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            transition={{
                              duration: 1.5,
                              delay: categoryIndex * 0.1 + skillIndex * 0.1,
                              ease: 'easeOut'
                            }}
                            viewport={{ once: true }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )
            })}
          </div>

          {/* Additional Tools */}
          <motion.div variants={itemVariants} className="mt-16">
            <h3 className="text-2xl font-semibold text-center mb-8 text-cyan-400">
              Development Tools & Environment
            </h3>
            <div className="flex flex-wrap justify-center gap-4">
              {[
                'VS Code', 'Jupyter', 'Linux', 'Docker', 'Git', 'GitHub',
                'Postman', 'Azure', 'Figma', 'DrawSQL', 'Streamlit'
              ].map((tool) => (
                <motion.span
                  key={tool}
                  className="px-4 py-2 border border-cyan-500/30 bg-gray-800/50 rounded-full text-sm hover:bg-cyan-500/10 transition-all duration-300"
                  whileHover={{ scale: 1.05 }}
                >
                  {tool}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Skills
