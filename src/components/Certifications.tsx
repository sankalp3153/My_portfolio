import React from 'react'
import { motion } from 'framer-motion'
import { Award, ExternalLink, Calendar, CheckCircle } from 'lucide-react'

const Certifications = () => {
  const certifications = [
    {
      title: 'PySpark – Hands-on Big Data with Python',
      provider: 'Udemy',
      year: '2024',
      description: 'Comprehensive course covering Apache Spark with Python for big data processing, including RDDs, DataFrames, and Spark SQL.',
      skills: ['Apache Spark', 'PySpark', 'Big Data', 'Data Processing', 'Python'],
      color: 'cyber-blue',
      status: 'Completed',
      credentialUrl: '#'
    },
    {
      title: 'AWS Certified Solutions Architect (Associate Level)',
      provider: 'Amazon Web Services',
      year: '2024',
      description: 'Self-study preparation for AWS Solutions Architect certification, covering cloud architecture, security, and best practices.',
      skills: ['AWS', 'Cloud Architecture', 'EC2', 'S3', 'VPC', 'IAM'],
      color: 'cyber-purple',
      status: 'In Progress',
      credentialUrl: '#'
    },
    {
      title: 'Docker & Jenkins for DevOps Projects',
      provider: 'Udemy',
      year: '2024',
      description: 'Practical course on containerization with Docker and CI/CD pipelines using Jenkins for modern DevOps workflows.',
      skills: ['Docker', 'Jenkins', 'CI/CD', 'DevOps', 'Containerization'],
      color: 'cyber-green',
      status: 'Completed',
      credentialUrl: '#'
    },
    {
      title: 'Startup Bootcamp',
      provider: 'TIE Global',
      year: 'March 2023',
      description: 'Intensive bootcamp covering entrepreneurship fundamentals, startup methodologies, and business development strategies.',
      skills: ['Entrepreneurship', 'Business Development', 'Startup Strategy', 'Leadership'],
      color: 'cyber-blue',
      status: 'Completed',
      credentialUrl: '#'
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
    <section id="certifications" className="py-20 px-6">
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
              <span className="glow-text">Certifications</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-400 mx-auto mb-6"></div>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Continuous learning through professional certifications and specialized courses 
              to stay current with industry trends and technologies.
            </p>
          </motion.div>

          {/* Certifications Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {certifications.map((cert, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="tech-card group"
                whileHover={{ scale: 1.02 }}
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className={`p-3 rounded-lg ${cert.color === 'cyber-blue' ? 'bg-cyan-500/10 border-cyan-500/30' : cert.color === 'cyber-purple' ? 'bg-purple-500/10 border-purple-500/30' : 'bg-green-500/10 border-green-500/30'}`}>
                      <Award className={`w-6 h-6 ${cert.color === 'cyber-blue' ? 'text-cyan-400' : cert.color === 'cyber-purple' ? 'text-purple-400' : 'text-green-400'}`} />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white leading-tight">{cert.title}</h3>
                      <p className={`${cert.color === 'cyber-blue' ? 'text-cyan-400' : cert.color === 'cyber-purple' ? 'text-purple-400' : 'text-green-400'} font-semibold`}>{cert.provider}</p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end space-y-2">
                    <div className="flex items-center space-x-2 text-gray-400">
                      <Calendar className="w-4 h-4" />
                      <span className="text-sm">{cert.year}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CheckCircle className={`w-4 h-4 ${cert.status === 'Completed' ? 'text-green-400' : 'text-yellow-400'}`} />
                      <span className={`text-xs font-semibold ${cert.status === 'Completed' ? 'text-green-400' : 'text-yellow-400'}`}>
                        {cert.status}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <p className="text-gray-300 mb-4 leading-relaxed">
                  {cert.description}
                </p>

                {/* Skills */}
                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-gray-400 mb-2">Skills Acquired</h4>
                  <div className="flex flex-wrap gap-2">
                    {cert.skills.map((skill) => (
                      <span
                        key={skill}
                        className={`px-2 py-1 ${cert.color === 'cyber-blue' ? 'bg-cyan-500/10 border-cyan-500/30 text-cyan-400' : cert.color === 'cyber-purple' ? 'bg-purple-500/10 border-purple-500/30 text-purple-400' : 'bg-green-500/10 border-green-500/30 text-green-400'} rounded text-xs`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Button */}
                <motion.a
                  href={cert.credentialUrl}
                  className={`inline-flex items-center space-x-2 px-4 py-2 ${cert.color === 'cyber-blue' ? 'bg-cyan-500/10 border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/20' : cert.color === 'cyber-purple' ? 'bg-purple-500/10 border-purple-500/30 text-purple-400 hover:bg-purple-500/20' : 'bg-green-500/10 border-green-500/30 text-green-400 hover:bg-green-500/20'} rounded-lg transition-all duration-300`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>View Credential</span>
                </motion.a>
              </motion.div>
            ))}
          </div>

          {/* Learning Philosophy */}
          <motion.div variants={itemVariants} className="mt-16">
            <div className="tech-card max-w-4xl mx-auto text-center">
              <h3 className="text-2xl font-bold text-cyan-400 mb-4">Continuous Learning Philosophy</h3>
              <p className="text-gray-300 mb-6 leading-relaxed">
                I believe in the power of continuous learning and staying updated with the latest 
                technologies. These certifications represent my commitment to professional growth 
                and my passion for mastering new skills in the ever-evolving tech landscape.
              </p>
              
              {/* Learning Stats */}
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-cyan-400 mb-2">4+</div>
                  <div className="text-gray-400">Certifications</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-400 mb-2">100+</div>
                  <div className="text-gray-400">Hours of Learning</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-400 mb-2">15+</div>
                  <div className="text-gray-400">Technologies Explored</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Future Learning Goals */}
          <motion.div variants={itemVariants} className="mt-12">
            <h3 className="text-xl font-semibold text-center mb-6 text-purple-400">
              Upcoming Learning Goals
            </h3>
            <div className="flex flex-wrap justify-center gap-3">
              {[
                'Kubernetes Certification',
                'Google Cloud Professional',
                'Machine Learning Specialization',
                'System Design Course',
                'Blockchain Development',
                'Cybersecurity Fundamentals'
              ].map((goal) => (
                <span
                  key={goal}
                  className="px-3 py-1 bg-gray-700/50 border border-gray-600 text-gray-300 rounded-full text-sm hover:border-purple-500/50 hover:text-purple-400 transition-all duration-300"
                >
                  {goal}
                </span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Certifications
