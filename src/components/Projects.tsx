import React from 'react'
import { motion } from 'framer-motion'
import { ExternalLink, Github, Users, TrendingUp, Database, Brain } from 'lucide-react'

const Projects = () => {
  const projects = [
    {
      title: 'CodersCrux',
      description: 'A full-stack web application built with MERN stack featuring scalable SQL-based architecture. Redesigned database schema improving data retrieval efficiency by 40% and migrated from NoSQL to SQL for enhanced data integrity.',
      technologies: ['React', 'Node.js', 'MongoDB', 'MySQL', 'Express'],
      features: [
        'Scalable SQL-based schema design',
        'Complex ERD modeling for workflows',
        'Support for 200+ active users',
        '40% improved data retrieval efficiency'
      ],
      icon: Users,
      color: 'cyber-blue',
      liveUrl: '#',
      githubUrl: 'https://github.com/sankalp3153/crx_db.git',
      status: 'Under Development'
    },
    {
      title: 'Chat Sentiment Analysis',
      description: 'Advanced NLP model for WhatsApp chat sentiment analysis using Random Forest and AdaBoost classifiers. Features an interactive Streamlit dashboard with 92% accuracy and engaging user experience.',
      technologies: ['Python', 'NLP', 'Random Forest', 'Streamlit', 'TF-IDF'],
      features: [
        '92% sentiment classification accuracy',
        'TF-IDF vectorization preprocessing',
        'Interactive Streamlit dashboard',
        '3+ minutes average user engagement'
      ],
      icon: Brain,
      color: 'cyber-purple',
      liveUrl: '#',
      githubUrl: 'https://github.com/sankalp3153/Chat_Analysis.git',
      status: 'Completed'
    },
    {
      title: 'Barbell - Lifting Companion',
      description: 'Comprehensive workout platform offering structured programs for all fitness levels. Built with Django backend, featuring secure authentication, progress tracking, and educational content.',
      technologies: ['Django', 'MySQL', 'HTML', 'CSS', 'JavaScript', 'Bootstrap'],
      features: [
        '3 structured workout programs',
        '35% increased user retention',
        '15+ educational articles',
        'Mobile-responsive design'
      ],
      icon: TrendingUp,
      color: 'cyber-green',
      liveUrl: '#',
      githubUrl: 'https://github.com/sankalp3153/guts_barbell.git',
      status: 'Live'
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
    <section id="projects" className="py-20 px-6">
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
              <span className="glow-text">Featured Projects</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-cyber-blue to-cyber-purple mx-auto mb-6"></div>
            <p className="text-gray-400 max-w-2xl mx-auto">
              A showcase of my recent work, demonstrating expertise in full-stack development, 
              machine learning, and scalable application architecture.
            </p>
          </motion.div>

          {/* Projects Grid */}
          <div className="space-y-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                variants={itemVariants}
                className="tech-card group"
                whileHover={{ scale: 1.01 }}
              >
                <div className="grid lg:grid-cols-3 gap-8 items-center">
                  {/* Project Icon & Status */}
                  <div className="lg:col-span-1">
                    <div className="flex items-center space-x-4 mb-4">
                      <div className={`p-4 rounded-xl bg-${project.color}/10 border border-${project.color}/30`}>
                        <project.icon className={`w-8 h-8 text-${project.color}`} />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-white">{project.title}</h3>
                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold bg-${project.color}/10 text-${project.color} border border-${project.color}/30`}>
                          {project.status}
                        </span>
                      </div>
                    </div>
                    
                    {/* Technologies */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-1 bg-gray-700 text-gray-300 rounded text-sm"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex space-x-3">
                      <motion.a
                        href={project.liveUrl}
                        className={`flex items-center space-x-2 px-4 py-2 bg-${project.color}/10 border border-${project.color}/30 text-${project.color} rounded-lg hover:bg-${project.color}/20 transition-all duration-300`}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <ExternalLink className="w-4 h-4" />
                        <span>Live Demo</span>
                      </motion.a>
                      <motion.a
                        href={project.githubUrl}
                        className="flex items-center space-x-2 px-4 py-2 border border-gray-600 text-gray-300 rounded-lg hover:border-gray-500 hover:text-white transition-all duration-300"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Github className="w-4 h-4" />
                        <span>Code</span>
                      </motion.a>
                    </div>
                  </div>

                  {/* Project Details */}
                  <div className="lg:col-span-2 space-y-4">
                    <p className="text-gray-300 leading-relaxed">
                      {project.description}
                    </p>
                    
                    {/* Key Features */}
                    <div>
                      <h4 className="text-lg font-semibold text-white mb-3">Key Features & Achievements</h4>
                      <div className="grid md:grid-cols-2 gap-2">
                        {project.features.map((feature, featureIndex) => (
                          <div key={featureIndex} className="flex items-center space-x-2">
                            <div className={`w-2 h-2 rounded-full bg-${project.color}`}></div>
                            <span className="text-gray-400 text-sm">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* View More Projects */}
          <motion.div variants={itemVariants} className="text-center mt-12">
            <motion.a
              href="https://github.com/sankalp3153"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary inline-flex items-center space-x-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Github className="w-5 h-5" />
              <span>View More Projects on GitHub</span>
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Projects
