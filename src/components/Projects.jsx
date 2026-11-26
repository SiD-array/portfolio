import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaGithub, FaExternalLinkAlt, FaCode, FaDatabase, FaBrain, FaChartLine, FaMobile, FaServer, FaEye, FaCheckCircle, FaCog, FaChevronDown, FaChevronUp, FaStar, FaRegStar, FaCloud, FaHandPaper } from 'react-icons/fa'

const Projects = () => {
  const [hoveredProject, setHoveredProject] = useState(null)
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [showAllCompleted, setShowAllCompleted] = useState(false)
  const [showAllInProgress, setShowAllInProgress] = useState(false)
  const [starredProjects, setStarredProjects] = useState([9, 8, 1]) // Default starred project IDs
  
  const PROJECTS_TO_SHOW = 3
  const MAX_STARRED = 3

  const toggleStar = (projectId) => {
    setStarredProjects(prev => {
      if (prev.includes(projectId)) {
        // Remove star
        return prev.filter(id => id !== projectId)
      } else if (prev.length < MAX_STARRED) {
        // Add star if under limit
        return [...prev, projectId]
      } else {
        // Already at max, show alert or just don't add
        return prev
      }
    })
  }

  const isStarred = (projectId) => starredProjects.includes(projectId)

  // Completed Projects
  const completedProjects = [
    {
      id: 9,
      title: "SensorLens — Industrial Telemetry Analytics",
      description: "Domain-agnostic industrial telemetry analytics and sensor diagnostics platform featuring multi-run analysis, channel alignment, five correlation algorithms (Pearson & DTW), and automated ML benchmarking.",
      longDescription: "Built an industrial telemetry analytics workbench for multi-run sensor exploration, baseline tolerance corridors, and waveform similarity diagnostics. Supports Excel test-run ingestion, asynchronous channel alignment, five correlation and waveform similarity algorithms including Pearson correlation and Dynamic Time Warping (DTW), and automated benchmarking of Random Forest, XGBoost, and LightGBM models with 19/19 passing backend tests.",
      image: "/api/placeholder/600/400",
      technologies: ["TypeScript", "React", "FastAPI", "Python", "SciPy", "Scikit-learn", "XGBoost", "LightGBM"],
      category: "ml",
      github: "https://github.com/SiD-array/SensorLens",
      live: "https://sensor-lens.vercel.app/",
      features: [
        "Multi-run sensor telemetry exploration",
        "Five correlation & similarity algorithms (Pearson, DTW)",
        "Automated Random Forest, XGBoost & LightGBM benchmarking",
        "Baseline tolerance corridors & channel alignment",
        "Excel test-run ingestion pipeline"
      ],
      icon: FaChartLine,
      color: "neon-cyan",
      date: "October 2026",
      achievements: [
        "Achieved 19/19 passing backend tests across telemetry and ML benchmarking APIs",
        "Implemented 5 correlation algorithms including Pearson correlation and Dynamic Time Warping (DTW)",
        "Automated benchmarking across Random Forest, XGBoost, and LightGBM models",
        "Deployed interactive React & TypeScript diagnostics workbench on Vercel"
      ]
    },
    {
      id: 1,
      title: "RNA-Seq Cancer Biomarker Discovery",
      description: "Implemented a robust ML pipeline analyzing RNA-Seq data from TCGA, achieving 100% F1-Macro Score for multi-class cancer subtype classification with a validated 50-gene biomarker panel.",
      longDescription: "Built a comprehensive machine learning pipeline to analyze high-dimensional RNA sequencing data from The Cancer Genome Atlas (TCGA), successfully classifying five distinct cancer subtypes (BRCA, COAD, KIRC, LUAD, PRAD). The pipeline uses model interpretability to establish a definitive 50-gene biomarker panel validated via external bioinformatics pathway analysis.",
      image: "/api/placeholder/600/400",
      technologies: ["Python", "Scikit-learn", "Pandas", "NumPy", "Matplotlib", "gProfiler"],
      category: "ml",
      github: "https://github.com/SiD-array/rna-seq-cancer-biomarker-discovery",
      live: "https://biomarker-discovery-app.vercel.app",
      features: [
        "Multi-class cancer subtype classification",
        "50-gene biomarker panel discovery",
        "Pathway enrichment analysis",
        "Interactive web dashboard",
        "Model interpretability analysis"
      ],
      icon: FaBrain,
      color: "neon-purple",
      date: "December 2025",
      achievements: [
        "Achieved 100% F1-Macro Score using Logistic Regression classifier",
        "Identified and validated 50-gene biomarker panel via gProfiler pathway analysis",
        "Processed 801 samples with 20,531 gene features across 5 cancer types",
        "Deployed interactive dashboard on Vercel for result visualization"
      ]
    },
    {
      id: 2,
      title: "Reddit Comments Big Data Analysis",
      description: "Big Data analysis of ~50M Reddit comments using a 3-phase approach: relational modeling (PostgreSQL), document-oriented design (MongoDB), and data mining with Apriori algorithm.",
      longDescription: "Comprehensive Big Data project analyzing the Reddit Comments May 2015 dataset containing approximately 50 million comments. Implemented a 3-phase methodology covering relational database design, NoSQL document modeling, and association rule mining to discover patterns in Reddit user behavior.",
      image: "/api/placeholder/600/400",
      technologies: ["Python", "PostgreSQL", "MongoDB", "Pandas", "mlxtend", "Apriori"],
      category: "data",
      github: "https://github.com/SiD-array/Reddit-Comments-May-2015-Data-Analysis",
      live: "https://reddit-comments-may-2015-data-analy.vercel.app",
      features: [
        "3-phase data architecture approach",
        "PostgreSQL relational modeling",
        "MongoDB document-oriented design",
        "Apriori association rule mining",
        "Interactive analytics dashboard"
      ],
      icon: FaDatabase,
      color: "neon-cyan",
      date: "November 2025",
      achievements: [
        "Processed and analyzed ~50 million Reddit comments",
        "Achieved 23.6x query speedup with optimized indexing",
        "Discovered user behavior patterns using Apriori algorithm",
        "Built ETL pipeline handling 50K rows/chunk for streaming ingestion"
      ]
    },
    {
      id: 3,
      title: "F# Applications in Data Science",
      description: "Demonstrating functional programming approaches to data science using F#. Features data analysis, cleaning, and visualization using Deedle & Plotly.NET with the Palmer Penguins dataset.",
      longDescription: "A collection of projects showcasing how F#'s expressive syntax, type safety, and functional paradigms make it excellent for data analysis workflows. Demonstrates functional data transformation pipelines, safe missing value handling with pattern matching, and interactive visualizations.",
      image: "/api/placeholder/600/400",
      technologies: ["F#", ".NET 9.0", "Deedle", "Plotly.NET", "FSharp.Data"],
      category: "data",
      github: "https://github.com/SiD-array/F-applications",
      live: "https://f-applications.vercel.app",
      features: [
        "Functional data transformation pipelines",
        "Type-safe data manipulation with Deedle",
        "Interactive Plotly.NET visualizations",
        "Pattern matching for missing values",
        "Palmer Penguins data analysis"
      ],
      icon: FaChartLine,
      color: "neon-cyan",
      date: "November 2025",
      achievements: [
        "Built complete data analysis pipeline using functional programming",
        "Implemented type-safe data cleaning with F# pattern matching",
        "Created interactive HTML visualizations with Plotly.NET",
        "Demonstrated F#'s pipeline operator for readable data transformations"
      ]
    },
    {
      id: 4,
      title: "Sudoku Puzzle Generator & Solver",
      description: "A comprehensive Sudoku application built in C# with backtracking algorithm for puzzle generation and solving. Features both console and Windows Forms GUI with MVVM architecture.",
      longDescription: "Built a complete Sudoku puzzle application in C# that generates and solves puzzles of different sizes (4x4, 9x9) and difficulty levels. Implements backtracking algorithm for puzzle generation and validation. Features clean MVVM architecture with both console and Windows Forms interfaces.",
      image: "/api/placeholder/600/400",
      technologies: ["C#", ".NET 9.0", "Windows Forms", "MVVM", "Backtracking Algorithm"],
      category: "fullstack",
      github: "https://github.com/SiD-array/sudoku-puzzle",
      live: "#",
      features: [
        "Multiple grid sizes (4x4 and 9x9)",
        "Three difficulty levels",
        "Backtracking puzzle generation",
        "Windows Forms GUI",
        "Real-time input validation"
      ],
      icon: FaCode,
      color: "neon-purple",
      date: "October 2025",
      achievements: [
        "Implemented backtracking algorithm for valid Sudoku generation",
        "Built clean MVVM architecture with separation of concerns",
        "Created interactive Windows Forms GUI with visual grid separators",
        "Developed comprehensive validation for rows, columns, and sub-boxes"
      ]
    },
    {
      id: 5,
      title: "Real-Time Stock Analysis Dashboard",
      description: "Designed and deployed a full-stack stock analysis web application with interactive multi-timeframe charts, anomaly detection, and predictive modeling.",
      longDescription: "Built a comprehensive financial dashboard that processes real-time stock data and applies multiple machine learning algorithms for price prediction. The system includes interactive visualizations, portfolio tracking, and automated alerts with 99.9% uptime supporting 100+ active users.",
      image: "/api/placeholder/600/400",
      technologies: ["React (Vite)", "TailwindCSS", "Recharts", "Firebase", "FastAPI", "XGBoost", "TensorFlow", "VADER"],
      category: "fullstack",
      github: "https://github.com/SiD-array/StockView",
      live: "https://stock-view-ebon.vercel.app/",
      features: [
        "Interactive multi-timeframe charts",
        "Anomaly detection algorithms",
        "Predictive modeling with ML",
        "Firebase watchlist functionality",
        "News API sentiment analysis"
      ],
      icon: FaChartLine,
      color: "neon-cyan",
      date: "October 2025",
      achievements: [
        "Integrated 5 ML models: Linear Regression, Random Forest, XGBoost, LightGBM & CNN with comparison dashboard",
        "Engineered 20+ technical indicators with VADER sentiment analysis and Z-score anomaly detection",
        "Deployed frontend on Vercel and backend on Render with Firebase-backed watchlist sync",
        "Complete UI overhaul with dark theme, glassmorphism, and interactive gradient charts"
      ]
    },
    {
      id: 6,
      title: "CineMatch - Movie Recommender",
      description: "Content-based movie recommendation system using TF-IDF algorithm and cosine similarity with a Netflix-inspired Streamlit app deployed on cloud.",
      longDescription: "A sophisticated movie recommendation engine analyzing movie metadata (genres, cast, crew, keywords, plot) using optimized TF-IDF vectorization with bigram support. Features a modern Netflix-inspired dark theme UI with smooth animations and fast cached performance.",
      image: "/api/placeholder/600/400",
      technologies: ["Python", "Streamlit", "Scikit-learn", "Pandas", "NumPy", "TMDB API"],
      category: "ml",
      github: "https://github.com/SiD-array/movie-recommender",
      live: "https://cinematch-movie-recommend.streamlit.app",
      features: [
        "TF-IDF with bigram vectorization",
        "Netflix-inspired dark theme UI",
        "TMDB API integration",
        "Cached model loading",
        "4,800+ movie database"
      ],
      icon: FaBrain,
      color: "neon-purple",
      date: "June 2024",
      achievements: [
        "Implemented optimized TF-IDF algorithm with bigram support for better recommendations",
        "Built modern Netflix-inspired UI with smooth animations",
        "Integrated TMDB API for real-time movie posters and data",
        "Deployed live app on Streamlit Cloud with cached performance"
      ]
    },
    {
      id: 8,
      title: "Autonomous Cloud Governance",
      description: "Multi-agent cloud system with real-time fiscal governance, agentic circuit breakers, and dynamic model routing to prevent cloud bill shock in autonomous AI workflows.",
      longDescription: "Budget-Aware AI Squad is a decentralized multi-agent framework integrating financial self-awareness into AI agent meshes. It acts as a fiscal guardrail ensuring autonomous systems stay within budget through Supervisor, Accountant, Researcher, and Writer agents with cost-aware orchestration and complexity-aware routing.",
      image: "/api/placeholder/600/400",
      technologies: ["Python", "LangGraph", "Ollama", "AWS", "React", "Multi-Agent Systems", "FinOps"],
      category: "ml",
      github: "https://github.com/SiD-array/Autonomous-Cloud-Governance",
      live: "https://autonomous-cloud-governance.vercel.app",
      features: [
        "Agentic Circuit Breakers",
        "Dynamic Model Routing",
        "Real-time Cost Telemetry",
        "Multi-agent Orchestration",
        "Local LLM Integration"
      ],
      icon: FaCloud,
      color: "neon-cyan",
      date: "April 2026",
      achievements: [
        "Shipped multi-agent pipeline with Supervisor-Accountant-Researcher-Writer orchestration",
        "Built fiscal ledger and circuit breakers for real-time budget governance",
        "Integrated Ollama for local LLM execution with complexity-aware model routing",
        "Deployed live demo on Vercel with AWS-backed cloud infrastructure"
      ]
    },
    {
      id: 7,
      title: "PG Life Web Application",
      description: "Pioneered full-stack housing platform for exploring and bookmarking accommodations across multiple cities with user authentication.",
      longDescription: "Created a comprehensive property management platform for PG accommodations with advanced search capabilities, user authentication, and real-time resource updates. The platform features responsive design, optimized database queries, and seamless user experience across desktop and mobile environments.",
      image: "/api/placeholder/600/400",
      technologies: ["HTML", "CSS", "Bootstrap 5", "Javascript", "AJAX", "PHP", "MySQL"],
      category: "fullstack",
      github: "https://github.com/SiD-array/PGLife",
      live: "https://pg-life-demo.netlify.app",
      features: [
        "Multi-city accommodation search",
        "User authentication system",
        "Bookmark and favorites functionality",
        "Real-time resource updates",
        "Responsive mobile design"
      ],
      icon: FaDatabase,
      color: "neon-cyan",
      date: "March 2023",
      achievements: [
        "Pioneered full-stack housing platform with multi-city support",
        "Accelerated SQL queries resulting in 40% faster load times",
        "Implemented user authentication and bookmarking system",
        "Deployed fully responsive UI across desktop and mobile using Bootstrap and CSS Grid"
      ]
    }
  ]

  // In-Progress Projects
  const inProgressProjects = [
    {
      id: 102,
      title: "SignLens - Real-Time ASL Recognition",
      description: "Real-time American Sign Language recognition using MediaPipe hand landmarks and LSTM sequence modeling over 30-frame sliding windows, scaling toward WLASL100 vocabulary.",
      longDescription: "Building a comprehensive real-time ASL recognition system that captures webcam video, extracts multi-hand 3D landmarks with MediaPipe, and runs a sliding-window LSTM model over 30-frame sequences to recognize ASL signs with live captions. Includes temporal smoothing, handedness invariance, and support for webcam, file, and YouTube input sources.",
      image: "/api/placeholder/600/400",
      technologies: ["Python", "TensorFlow", "OpenCV", "MediaPipe", "LSTM", "Scikit-learn", "WLASL100"],
      category: "ml",
      github: "https://github.com/SiD-array/SignLens-RealTime-ASL-Recognition",
      live: "#",
      features: [
        "Real-time hand landmark extraction",
        "Temporal smoothing (7/10 frame agreement)",
        "Handedness invariance (left/right support)",
        "Multi-source video input (webcam, file, YouTube)",
        "Live caption display with confidence scores"
      ],
      icon: FaHandPaper,
      color: "neon-purple",
      date: "In Progress",
      status: "in-progress",
      achievements: [
        "Achieved 98.45% accuracy with Random Forest; building LSTM for motion-based recognition",
        "Supports 5 gestures: Hello, Thank You, Sorry, Yes, No with F1-scores 0.97-1.00",
        "Implemented two-stage landmark normalization (translation + scale) with 7/10 frame agreement",
        "Scaling toward WLASL100 vocabulary with multi-source video input support"
      ]
    }
    
  ]

  const categories = [
    { id: 'all', label: 'All Projects', icon: FaEye },
    { id: 'fullstack', label: 'Full-Stack', icon: FaServer },
    { id: 'ml', label: 'Machine Learning', icon: FaBrain },
    { id: 'data', label: 'Data Analytics', icon: FaChartLine },
    { id: 'mobile', label: 'Mobile', icon: FaMobile }
  ]

  const filterProjects = (projects) => {
    return selectedCategory === 'all' 
      ? projects 
      : projects.filter(project => project.category === selectedCategory)
  }

  const filteredCompletedProjects = filterProjects(completedProjects)
  const filteredInProgressProjects = filterProjects(inProgressProjects)
  
  // Sort projects with starred ones at the top
  const sortedCompletedProjects = [...filteredCompletedProjects].sort((a, b) => {
    const aStarred = starredProjects.includes(a.id)
    const bStarred = starredProjects.includes(b.id)
    if (aStarred && !bStarred) return -1
    if (!aStarred && bStarred) return 1
    return 0 // Keep original order for same starred status
  })
  
  // Get displayed projects based on "show all" state
  const displayedCompletedProjects = showAllCompleted 
    ? sortedCompletedProjects 
    : sortedCompletedProjects.slice(0, PROJECTS_TO_SHOW)
  
  const displayedInProgressProjects = showAllInProgress 
    ? filteredInProgressProjects 
    : filteredInProgressProjects.slice(0, PROJECTS_TO_SHOW)

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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

  return (
    <section id="projects" className="section-padding bg-gradient-to-b from-dark-bg to-card-bg">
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
            <span className="gradient-text">Featured Projects</span>
          </motion.h2>
          <motion.p 
            variants={itemVariants}
            className="text-xl text-text-gray max-w-3xl mx-auto leading-relaxed mb-8"
          >
            A showcase of my recent work, demonstrating expertise in full-stack development, 
            machine learning, and data visualization.
          </motion.p>

          {/* Category Filter */}
          <motion.div 
            variants={itemVariants}
            className="flex flex-wrap justify-center gap-4 mb-12"
          >
            {categories.map((category) => (
              <motion.button
                key={category.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-all duration-300 ${
                  selectedCategory === category.id
                    ? 'bg-neon-cyan text-dark-bg'
                    : 'glass-effect text-text-gray hover:text-neon-cyan hover:border-neon-cyan/50'
                }`}
              >
                <category.icon size={16} />
                <span className="font-medium">{category.label}</span>
              </motion.button>
            ))}
          </motion.div>
        </motion.div>

        {/* Completed Projects Section */}
        {filteredCompletedProjects.length > 0 && (
          <>
            <motion.div
              variants={itemVariants}
              className="flex flex-col items-center gap-2 mb-8"
            >
              <div className="flex items-center gap-3">
                <FaCheckCircle className="text-green-400 text-2xl" />
                <h3 className="text-2xl md:text-3xl font-bold text-text-light">
                  Completed Projects
                </h3>
                <span className="px-3 py-1 bg-green-500/20 text-green-400 border border-green-500/30 rounded-full text-sm font-medium">
                  {filteredCompletedProjects.length}
                </span>
              </div>
              <div className="flex items-center gap-2 text-sm text-text-gray">
                <FaStar className="text-yellow-400" size={14} />
                <span>
                  {starredProjects.length}/{MAX_STARRED} Featured Projects
                </span>
                <span className="text-text-gray/50">•</span>
              </div>
            </motion.div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              <AnimatePresence>
                {displayedCompletedProjects.map((project) => (
                  <motion.div
                    key={project.id}
                    variants={itemVariants}
                    layout
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    whileHover={{ y: -10 }}
                    onHoverStart={() => setHoveredProject(project.id)}
                    onHoverEnd={() => setHoveredProject(null)}
                    className="group relative"
                  >
                    <div className={`glass-effect rounded-lg overflow-hidden hover:neon-glow transition-all duration-300 h-full ${
                      isStarred(project.id) 
                        ? 'ring-2 ring-yellow-400/50 shadow-[0_0_20px_rgba(250,204,21,0.3)]' 
                        : ''
                    }`}>
                      {/* Starred Badge */}
                      {isStarred(project.id) && (
                        <div className="absolute top-0 left-0 z-10">
                          <div className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-dark-bg text-xs font-bold px-3 py-1 rounded-br-lg flex items-center gap-1">
                            <FaStar size={10} />
                            <span>Featured</span>
                          </div>
                        </div>
                      )}
                      {/* Project Image */}
                      <div className="relative h-48 bg-gradient-to-br from-neon-cyan/20 to-neon-purple/20 overflow-hidden">
                        <motion.div
                          whileHover={{ scale: 1.1 }}
                          className="w-full h-full flex items-center justify-center"
                        >
                          <project.icon className={`text-${project.color} text-6xl opacity-50`} />
                        </motion.div>
                        <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/80 to-transparent" />
                        
                        {/* Category Badge */}
                        <div className="absolute top-4 left-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold bg-${project.color}/20 text-${project.color} border border-${project.color}/30`}>
                            {categories.find(cat => cat.id === project.category)?.label}
                          </span>
                        </div>

                        {/* Completed Badge & Star Button */}
                        <div className="absolute top-4 right-4 flex items-center gap-2">
                          <motion.button
                            whileHover={{ scale: 1.2 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={(e) => {
                              e.stopPropagation()
                              toggleStar(project.id)
                            }}
                            className={`p-1.5 rounded-full transition-all duration-300 ${
                              isStarred(project.id)
                                ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
                                : 'bg-dark-bg/60 text-text-gray hover:text-yellow-400 border border-transparent hover:border-yellow-500/30'
                            }`}
                            title={isStarred(project.id) ? 'Remove from favorites' : starredProjects.length >= MAX_STARRED ? 'Max 3 starred projects' : 'Add to favorites'}
                          >
                            {isStarred(project.id) ? <FaStar size={14} /> : <FaRegStar size={14} />}
                          </motion.button>
                          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-500/20 text-green-400 border border-green-500/30">
                            ✓ Completed
                          </span>
                        </div>

                        {/* Action Buttons */}
                        <motion.div
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ 
                            opacity: hoveredProject === project.id ? 1 : 0,
                            y: hoveredProject === project.id ? 0 : 20
                          }}
                          className="absolute bottom-4 right-4 flex space-x-2"
                        >
                          <motion.a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className="p-2 bg-dark-bg/80 rounded-full text-text-light hover:text-neon-cyan transition-colors duration-300"
                          >
                            <FaGithub size={16} />
                          </motion.a>
                          {project.live !== "#" && (
                            <motion.a
                              href={project.live}
                              target="_blank"
                              rel="noopener noreferrer"
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              className="p-2 bg-dark-bg/80 rounded-full text-text-light hover:text-neon-cyan transition-colors duration-300"
                            >
                              <FaExternalLinkAlt size={16} />
                            </motion.a>
                          )}
                        </motion.div>
                      </div>

                      {/* Project Content */}
                      <div className="p-6">
                        <div className="flex justify-between items-start mb-3">
                          <h3 className="text-xl font-bold text-text-light group-hover:text-neon-cyan transition-colors duration-300">
                            {project.title}
                          </h3>
                          {project.date && (
                            <span className="text-sm text-neon-cyan font-medium">
                              {project.date}
                            </span>
                          )}
                        </div>
                        <p className="text-text-gray mb-4 leading-relaxed">
                          {project.description}
                        </p>

                        {/* Technologies */}
                        <div className="mb-4">
                          <div className="flex flex-wrap gap-2">
                            {project.technologies.map((tech, idx) => (
                              <span
                                key={idx}
                                className="px-2 py-1 bg-neon-purple/10 text-neon-purple border border-neon-purple/30 rounded text-xs"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Key Achievements */}
                        {project.achievements && (
                          <div className="space-y-2 mb-4">
                            <h4 className="text-sm font-semibold text-neon-cyan">Key Achievements:</h4>
                            {project.achievements.slice(0, 2).map((achievement, idx) => (
                              <div key={idx} className="flex items-start space-x-2 text-sm text-text-gray">
                                <span className="text-neon-cyan mt-1">•</span>
                                <span>{achievement}</span>
                              </div>
                            ))}
                            {project.achievements.length > 2 && (
                              <div className="text-sm text-neon-purple">
                                +{project.achievements.length - 2} more achievements
                              </div>
                            )}
                          </div>
                        )}

                        {/* Features */}
                        <div className="space-y-2">
                          <h4 className="text-sm font-semibold text-neon-cyan">Features:</h4>
                          {project.features.slice(0, 2).map((feature, idx) => (
                            <div key={idx} className="flex items-center space-x-2 text-sm text-text-gray">
                              <span className="text-neon-cyan">•</span>
                              <span>{feature}</span>
                            </div>
                          ))}
                          {project.features.length > 2 && (
                            <div className="text-sm text-neon-purple">
                              +{project.features.length - 2} more features
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>

            {/* View All Completed Projects Button */}
            {filteredCompletedProjects.length > PROJECTS_TO_SHOW && (
              <motion.div
                variants={itemVariants}
                className="text-center mt-8 mb-16"
              >
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowAllCompleted(!showAllCompleted)}
                  className="inline-flex items-center space-x-2 px-6 py-3 bg-green-500/10 border border-green-500/30 rounded-full text-green-400 hover:bg-green-500/20 transition-all duration-300"
                >
                  {showAllCompleted ? (
                    <>
                      <FaChevronUp size={16} />
                      <span>Show Less</span>
                    </>
                  ) : (
                    <>
                      <FaChevronDown size={16} />
                      <span>View All {filteredCompletedProjects.length} Completed Projects</span>
                    </>
                  )}
                </motion.button>
              </motion.div>
            )}

            {filteredCompletedProjects.length <= PROJECTS_TO_SHOW && (
              <div className="mb-16"></div>
            )}
          </>
        )}

        {/* In Progress Projects Section */}
        {filteredInProgressProjects.length > 0 && (
          <>
            <motion.div
              variants={itemVariants}
              className="flex items-center justify-center gap-3 mb-8"
            >
              <FaCog className="text-orange-400 text-2xl animate-spin" style={{ animationDuration: '3s' }} />
              <h3 className="text-2xl md:text-3xl font-bold text-text-light">
                Currently Working On
              </h3>
              <span className="px-3 py-1 bg-orange-500/20 text-orange-400 border border-orange-500/30 rounded-full text-sm font-medium animate-pulse">
                {filteredInProgressProjects.length}
              </span>
            </motion.div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              <AnimatePresence>
                {displayedInProgressProjects.map((project) => (
                  <motion.div
                    key={project.id}
                    variants={itemVariants}
                    layout
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    whileHover={{ y: -10 }}
                    onHoverStart={() => setHoveredProject(project.id)}
                    onHoverEnd={() => setHoveredProject(null)}
                    className="group relative"
                  >
                    <div className="glass-effect rounded-lg overflow-hidden hover:neon-glow transition-all duration-300 h-full border border-orange-500/20">
                      {/* Project Image */}
                      <div className="relative h-48 bg-gradient-to-br from-orange-500/10 to-neon-purple/20 overflow-hidden">
                        <motion.div
                          whileHover={{ scale: 1.1 }}
                          className="w-full h-full flex items-center justify-center"
                        >
                          <project.icon className={`text-${project.color} text-6xl opacity-50`} />
                        </motion.div>
                        <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/80 to-transparent" />
                        
                        {/* Category Badge */}
                        <div className="absolute top-4 left-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold bg-${project.color}/20 text-${project.color} border border-${project.color}/30`}>
                            {categories.find(cat => cat.id === project.category)?.label}
                          </span>
                        </div>

                        {/* In Progress Badge */}
                        <div className="absolute top-4 right-4">
                          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-orange-500/20 text-orange-400 border border-orange-500/30 animate-pulse">
                            🚧 In Progress
                          </span>
                        </div>

                        {/* Action Buttons */}
                        <motion.div
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ 
                            opacity: hoveredProject === project.id ? 1 : 0,
                            y: hoveredProject === project.id ? 0 : 20
                          }}
                          className="absolute bottom-4 right-4 flex space-x-2"
                        >
                          <motion.a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className="p-2 bg-dark-bg/80 rounded-full text-text-light hover:text-neon-cyan transition-colors duration-300"
                          >
                            <FaGithub size={16} />
                          </motion.a>
                          {project.live !== "#" && (
                            <motion.a
                              href={project.live}
                              target="_blank"
                              rel="noopener noreferrer"
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              className="p-2 bg-dark-bg/80 rounded-full text-text-light hover:text-neon-cyan transition-colors duration-300"
                            >
                              <FaExternalLinkAlt size={16} />
                            </motion.a>
                          )}
                        </motion.div>
                      </div>

                      {/* Project Content */}
                      <div className="p-6">
                        <div className="flex justify-between items-start mb-3">
                          <h3 className="text-xl font-bold text-text-light group-hover:text-orange-400 transition-colors duration-300">
                            {project.title}
                          </h3>
                          {project.date && (
                            <span className="text-sm text-orange-400 font-medium">
                              {project.date}
                            </span>
                          )}
                        </div>
                        <p className="text-text-gray mb-4 leading-relaxed">
                          {project.description}
                        </p>

                        {/* Technologies */}
                        <div className="mb-4">
                          <div className="flex flex-wrap gap-2">
                            {project.technologies.map((tech, idx) => (
                              <span
                                key={idx}
                                className="px-2 py-1 bg-neon-purple/10 text-neon-purple border border-neon-purple/30 rounded text-xs"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Current Progress */}
                        {project.achievements && (
                          <div className="space-y-2 mb-4">
                            <h4 className="text-sm font-semibold text-orange-400">Current Progress:</h4>
                            {project.achievements.slice(0, 2).map((achievement, idx) => (
                              <div key={idx} className="flex items-start space-x-2 text-sm text-text-gray">
                                <span className="text-orange-400 mt-1">→</span>
                                <span>{achievement}</span>
                              </div>
                            ))}
                            {project.achievements.length > 2 && (
                              <div className="text-sm text-neon-purple">
                                +{project.achievements.length - 2} more in progress
                              </div>
                            )}
                          </div>
                        )}

                        {/* Planned Features */}
                        <div className="space-y-2">
                          <h4 className="text-sm font-semibold text-orange-400">Planned Features:</h4>
                          {project.features.slice(0, 2).map((feature, idx) => (
                            <div key={idx} className="flex items-center space-x-2 text-sm text-text-gray">
                              <span className="text-orange-400">○</span>
                              <span>{feature}</span>
                            </div>
                          ))}
                          {project.features.length > 2 && (
                            <div className="text-sm text-neon-purple">
                              +{project.features.length - 2} more planned
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>

            {/* View All In Progress Projects Button */}
            {filteredInProgressProjects.length > PROJECTS_TO_SHOW && (
              <motion.div
                variants={itemVariants}
                className="text-center mt-8"
              >
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowAllInProgress(!showAllInProgress)}
                  className="inline-flex items-center space-x-2 px-6 py-3 bg-orange-500/10 border border-orange-500/30 rounded-full text-orange-400 hover:bg-orange-500/20 transition-all duration-300"
                >
                  {showAllInProgress ? (
                    <>
                      <FaChevronUp size={16} />
                      <span>Show Less</span>
                    </>
                  ) : (
                    <>
                      <FaChevronDown size={16} />
                      <span>View All {filteredInProgressProjects.length} In Progress Projects</span>
                    </>
                  )}
                </motion.button>
              </motion.div>
            )}
          </>
        )}

        {/* View More Button */}
        <motion.div
          variants={itemVariants}
          className="text-center mt-12"
        >
          <motion.a
            href="https://github.com/SiD-array"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-secondary inline-flex items-center space-x-2"
          >
            <FaGithub size={20} />
            <span>View All Projects on GitHub</span>
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}

export default Projects
