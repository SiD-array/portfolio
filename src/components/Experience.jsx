import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaBuilding, FaCalendarAlt, FaMapMarkerAlt, FaChevronDown, FaChevronUp, FaCode, FaChartLine, FaLightbulb, FaGraduationCap, FaGlobeAmericas } from 'react-icons/fa'

const Experience = () => {
  const [expandedCard, setExpandedCard] = useState(null)

  const experiences = [
    {
      id: 1,
      company: "BSH Home Appliances Group",
      position: "AI/ML Engineering Intern (DAAD RISE Professional Scholar, Pre-Development)",
      duration: "May 2026 – Oct 2026",
      location: "Berlin, Germany · On-site",
      type: "Internship · 6 months",
      description: "Selected as a DAAD RISE Professional Scholar to contribute to software engineering, machine learning, and AI-driven pre-development initiatives.",
      achievements: [
        "TDMS Automation Pipeline: Engineered a Python-based automation pipeline to process and consolidate large-scale industrial test measurement data, generating structured summaries and streamlining data analysis workflows",
        "EdgeCV: Contributed to an edge-AI initiative for intelligent fabric recognition and automated laundry care recommendations, focusing on computer vision and resource-efficient machine learning for smart appliances",
        "SensorLens: Designed and implemented an industrial telemetry analytics platform featuring multi-run sensor analysis, five correlation algorithms, and automated benchmarking of Random Forest, XGBoost, and LightGBM models (19/19 passing backend tests)",
        "AI-Driven Detergent Dosage Prediction: Built an initial AI proof of concept for predicting detergent dosage from product label images, including dataset curation, preprocessing, and baseline model evaluation across 3,898 products"
      ],
      technologies: ["Python", "FastAPI", "React", "TensorFlow", "Scikit-learn", "XGBoost", "LightGBM", "Pandas", "NumPy", "Computer Vision"],
      metrics: [
        { label: "Program", value: "DAAD RISE", improvement: "Professional Scholar" },
        { label: "Dataset Curated", value: "3,898", improvement: "Products evaluated" },
        { label: "Backend Tests", value: "19/19", improvement: "SensorLens passing" }
      ],
      icon: FaGlobeAmericas,
      color: "neon-purple"
    },
    {
      id: 2,
      company: "Rochester Institute of Technology",
      position: "Grader — CSCI-243: The Mechanics of Programming",
      duration: "Jan 2026 – Apr 2026",
      location: "Rochester, New York, United States · On-site",
      type: "Part-time · 4 months",
      description: "Graded and reviewed programming assignments for correctness, efficiency, and security, providing consistent, constructive feedback aligned with course standards.",
      achievements: [
        "Graded assignments on program structure, execution mechanics, and translation processes",
        "Reviewed code for correctness, efficiency, and security with constructive feedback",
        "Supported course instruction by reinforcing core programming fundamentals and consistent grading standards",
        "Evaluated student submissions across multiple programming paradigms and systems concepts"
      ],
      technologies: ["Programming Fundamentals", "Code Review", "C", "Security Analysis"],
      metrics: [
        { label: "Course", value: "CSCI-243", improvement: "Mechanics of Programming" },
        { label: "Duration", value: "4 months", improvement: "Jan – Apr 2026" },
        { label: "Format", value: "Part-time", improvement: "On-site at RIT" }
      ],
      icon: FaGraduationCap,
      color: "neon-cyan"
    },
    {
      id: 3,
      company: "Verzeo",
      position: "Machine Learning Intern",
      duration: "May 2021 – Jul 2021",
      location: "India · Remote",
      type: "Internship · 3 months",
      description: "Improved machine learning model accuracy by 15% using algorithms such as Naïve Bayes, SVM, and Logistic Regression, outperforming baseline results.",
      achievements: [
        "Improved ML model accuracy by 15% using Naïve Bayes, SVM, and Logistic Regression, outperforming baseline results",
        "Re-engineered preprocessing pipelines, reducing sparse features by 30% and accelerating training time by 25% using Python, NumPy, and TensorFlow",
        "Designed and deployed a content-based movie recommendation system processing 5,000+ records per query, returning personalized top-5 results in under 1 second",
        "Built interactive analytical dashboards that cut manual analysis time by 50%"
      ],
      technologies: ["Python", "TensorFlow", "NumPy", "Scikit-learn", "Pandas", "Naïve Bayes", "SVM", "Logistic Regression"],
      metrics: [
        { label: "Accuracy Gain", value: "+15%", improvement: "vs baseline models" },
        { label: "Records Processed", value: "5,000+", improvement: "Content-based system" },
        { label: "Query Speed", value: "<1 second", improvement: "Top-5 recommendations" },
        { label: "Training Speed", value: "+25%", improvement: "Pipeline optimization" }
      ],
      icon: FaBuilding,
      color: "neon-cyan"
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  }

  const toggleExpanded = (id) => {
    setExpandedCard(expandedCard === id ? null : id)
  }

  return (
    <section id="experience" className="section-padding bg-gradient-to-b from-card-bg to-dark-bg">
      <div className="container-custom">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="text-center mb-16"
        >
          <motion.h2 
            variants={itemVariants}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            <span className="gradient-text">Professional Experience</span>
          </motion.h2>
          <motion.p 
            variants={itemVariants}
            className="text-xl text-text-gray max-w-3xl mx-auto leading-relaxed"
          >
            My journey in the tech industry, building innovative solutions and growing as a developer.
          </motion.p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="max-w-4xl mx-auto"
        >
          {/* Timeline */}
          <div className="relative">
            {/* Central Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-neon-cyan via-neon-purple to-neon-cyan hidden md:block"></div>
            
            {experiences.map((exp, index) => {
              const TimelineDot = (
                <motion.div
                  whileHover={{ scale: 1.2 }}
                  className={`w-16 h-16 shrink-0 rounded-full bg-${exp.color}/20 border-4 border-${exp.color} flex items-center justify-center z-10`}
                >
                  <exp.icon className={`text-${exp.color}`} size={20} />
                </motion.div>
              )

              const ExperienceCard = (
                <motion.div
                  whileHover={{ scale: 1.02, y: -5 }}
                  className="w-full"
                >
                  <div className="glass-effect p-6 rounded-lg hover:neon-glow transition-all duration-300">
                    {/* Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-text-light mb-1">
                          {exp.position}
                        </h3>
                        <p className="text-neon-cyan font-semibold mb-2">
                          {exp.company}
                        </p>
                        <div className="flex items-center space-x-4 text-sm text-text-gray">
                          <div className="flex items-center space-x-1">
                            <FaCalendarAlt size={12} />
                            <span>{exp.duration}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <FaMapMarkerAlt size={12} />
                            <span>{exp.location}</span>
                          </div>
                        </div>
                      </div>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => toggleExpanded(exp.id)}
                        className="text-neon-cyan hover:text-neon-purple transition-colors duration-300"
                      >
                        {expandedCard === exp.id ? <FaChevronUp size={20} /> : <FaChevronDown size={20} />}
                      </motion.button>
                    </div>

                    {/* Description */}
                    <p className="text-text-gray mb-4 leading-relaxed">
                      {exp.description}
                    </p>

                    {/* Type Badge */}
                    <div className="inline-block">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold bg-${exp.color}/20 text-${exp.color} border border-${exp.color}/30`}>
                        {exp.type}
                      </span>
                    </div>

                    {/* Expanded Content */}
                    <AnimatePresence>
                      {expandedCard === exp.id && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <div className="mt-6 pt-6 border-t border-border-gray">
                            {/* Achievements */}
                            <div className="mb-6">
                              <h4 className="text-lg font-semibold text-text-light mb-3 flex items-center">
                                <FaLightbulb className="text-neon-cyan mr-2" size={16} />
                                Key Achievements
                              </h4>
                              <ul className="space-y-2">
                                {exp.achievements.map((achievement, idx) => (
                                  <motion.li
                                    key={idx}
                                    initial={{ x: -20, opacity: 0 }}
                                    animate={{ x: 0, opacity: 1 }}
                                    transition={{ delay: idx * 0.1 }}
                                    className="flex items-start space-x-2 text-text-gray"
                                  >
                                    <span className="text-neon-cyan mt-1">•</span>
                                    <span>{achievement}</span>
                                  </motion.li>
                                ))}
                              </ul>
                            </div>

                            {/* Technologies */}
                            <div className="mb-6">
                              <h4 className="text-lg font-semibold text-text-light mb-3 flex items-center">
                                <FaCode className="text-neon-purple mr-2" size={16} />
                                Technologies Used
                              </h4>
                              <div className="flex flex-wrap gap-2">
                                {exp.technologies.map((tech, idx) => (
                                  <motion.span
                                    key={idx}
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{ delay: idx * 0.1 }}
                                    className="px-3 py-1 bg-neon-purple/10 text-neon-purple border border-neon-purple/30 rounded-full text-sm"
                                  >
                                    {tech}
                                  </motion.span>
                                ))}
                              </div>
                            </div>

                            {/* Metrics */}
                            <div>
                              <h4 className="text-lg font-semibold text-text-light mb-3 flex items-center">
                                <FaChartLine className="text-neon-cyan mr-2" size={16} />
                                Impact Metrics
                              </h4>
                              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                {exp.metrics.map((metric, idx) => (
                                  <motion.div
                                    key={idx}
                                    initial={{ y: 20, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ delay: idx * 0.1 }}
                                    className="text-center p-3 bg-neon-cyan/5 border border-neon-cyan/20 rounded-lg"
                                  >
                                    <div className="text-2xl font-bold text-neon-cyan mb-1">
                                      {metric.value}
                                    </div>
                                    <div className="text-sm text-text-gray mb-1">
                                      {metric.label}
                                    </div>
                                    <div className="text-xs text-neon-purple">
                                      {metric.improvement}
                                    </div>
                                  </motion.div>
                                ))}
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              )

              return (
                <motion.div
                  key={exp.id}
                  variants={itemVariants}
                  className="relative mb-16"
                >
                  {/* Mobile layout */}
                  <div className="flex flex-col items-center md:hidden">
                    {TimelineDot}
                    <div className="w-full mt-4">{ExperienceCard}</div>
                  </div>

                  {/* Desktop layout — fixed center column keeps all dots on the timeline */}
                  <div className="hidden md:grid md:grid-cols-[1fr_4rem_1fr] md:items-center md:gap-8">
                    <div className={index % 2 === 0 ? 'pr-4' : ''}>
                      {index % 2 === 0 && ExperienceCard}
                    </div>
                    <div className="flex justify-center">
                      {TimelineDot}
                    </div>
                    <div className={index % 2 !== 0 ? 'pl-4' : ''}>
                      {index % 2 !== 0 && ExperienceCard}
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>

          {/* Future Goals */}
          <motion.div
            variants={itemVariants}
            className="text-center mt-16"
          >
            <div className="glass-effect p-8 rounded-lg">
              <h3 className="text-2xl font-bold text-text-light mb-4">
                <span className="gradient-text">What's Next?</span>
              </h3>
              <p className="text-text-gray leading-relaxed max-w-2xl mx-auto">
                After completing my DAAD RISE internship at BSH Home Appliances Group in Berlin, I'm back at 
                RIT pursuing my MS in Computer Science (graduating May 2027). I'm currently exploring full-time 
                opportunities in Software Engineering, Applied AI, and Machine Learning in the United States 
                while building practical ML, telemetry, and multi-agent AI systems.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Experience
