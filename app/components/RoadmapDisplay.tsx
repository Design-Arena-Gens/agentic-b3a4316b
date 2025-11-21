"use client";

import { useState } from "react";
import {
  CheckCircle2,
  Circle,
  BookOpen,
  Code,
  Briefcase,
  Target,
  Calendar,
  TrendingUp,
  ArrowRight,
  Download,
  RefreshCw,
} from "lucide-react";

interface RoadmapDisplayProps {
  data: any;
  onRestart: () => void;
}

export function RoadmapDisplay({ data, onRestart }: RoadmapDisplayProps) {
  const [completedItems, setCompletedItems] = useState<Set<string>>(new Set());
  const [selectedPhase, setSelectedPhase] = useState<string>("phase1");

  const toggleComplete = (itemId: string) => {
    const newCompleted = new Set(completedItems);
    if (newCompleted.has(itemId)) {
      newCompleted.delete(itemId);
    } else {
      newCompleted.add(itemId);
    }
    setCompletedItems(newCompleted);
  };

  const roadmap = generateRoadmap(data);

  const getPhaseProgress = (phase: any) => {
    const total = phase.topics.length;
    const completed = phase.topics.filter((topic: any) => completedItems.has(topic.id)).length;
    return Math.round((completed / total) * 100);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">Your Personalized Learning Roadmap</h1>
            <p className="text-purple-300">
              Customized path to become a {data.careerGoal} - {data.timePerWeek} hours/week
            </p>
          </div>
          <button
            onClick={onRestart}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 text-purple-200 hover:bg-white/20 transition-all"
          >
            <RefreshCw className="w-4 h-4" />
            Restart
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-white/5 rounded-xl p-4 border border-white/10">
            <div className="flex items-center gap-3 mb-2">
              <Target className="w-5 h-5 text-purple-400" />
              <span className="text-purple-300 text-sm">Current Level</span>
            </div>
            <p className="text-white font-semibold capitalize">{data.currentLevel}</p>
          </div>
          <div className="bg-white/5 rounded-xl p-4 border border-white/10">
            <div className="flex items-center gap-3 mb-2">
              <Calendar className="w-5 h-5 text-blue-400" />
              <span className="text-purple-300 text-sm">Time Commitment</span>
            </div>
            <p className="text-white font-semibold">{data.timePerWeek} hours/week</p>
          </div>
          <div className="bg-white/5 rounded-xl p-4 border border-white/10">
            <div className="flex items-center gap-3 mb-2">
              <TrendingUp className="w-5 h-5 text-green-400" />
              <span className="text-purple-300 text-sm">Learning Goal</span>
            </div>
            <p className="text-white font-semibold capitalize">{data.learningGoal}</p>
          </div>
        </div>
      </div>

      {/* Phase Navigation */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {roadmap.phases.map((phase: any) => (
          <button
            key={phase.id}
            onClick={() => setSelectedPhase(phase.id)}
            className={`flex-shrink-0 px-6 py-3 rounded-lg font-semibold transition-all ${
              selectedPhase === phase.id
                ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white"
                : "bg-white/10 text-purple-200 hover:bg-white/20"
            }`}
          >
            <div>{phase.name}</div>
            <div className="text-xs mt-1 opacity-80">{getPhaseProgress(phase)}% complete</div>
          </button>
        ))}
      </div>

      {/* Phase Content */}
      {roadmap.phases.map((phase: any) => {
        if (selectedPhase !== phase.id) return null;

        return (
          <div key={phase.id} className="space-y-4">
            {/* Phase Overview */}
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
              <div className="flex items-start gap-4 mb-4">
                <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-full p-3">
                  {phase.icon}
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold text-white mb-2">{phase.name}</h2>
                  <p className="text-purple-300">{phase.description}</p>
                  <div className="mt-4 flex items-center gap-4 text-sm">
                    <span className="text-purple-200">
                      <strong className="text-white">Duration:</strong> {phase.duration}
                    </span>
                    <span className="text-purple-200">
                      <strong className="text-white">Focus:</strong> {phase.focus}
                    </span>
                  </div>
                </div>
              </div>

              <div className="w-full bg-white/20 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full transition-all"
                  style={{ width: `${getPhaseProgress(phase)}%` }}
                />
              </div>
            </div>

            {/* Topics */}
            <div className="grid gap-4">
              {phase.topics.map((topic: any) => {
                const isCompleted = completedItems.has(topic.id);
                return (
                  <div
                    key={topic.id}
                    className={`bg-white/10 backdrop-blur-lg rounded-xl p-6 border transition-all ${
                      isCompleted ? "border-green-500/50 bg-green-500/10" : "border-white/20"
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <button
                        onClick={() => toggleComplete(topic.id)}
                        className="flex-shrink-0 mt-1 text-purple-400 hover:text-purple-300 transition-colors"
                      >
                        {isCompleted ? (
                          <CheckCircle2 className="w-6 h-6 text-green-400" />
                        ) : (
                          <Circle className="w-6 h-6" />
                        )}
                      </button>

                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-white mb-2">{topic.title}</h3>
                        <p className="text-purple-300 mb-4">{topic.description}</p>

                        {/* Sub-topics */}
                        <div className="space-y-2 mb-4">
                          {topic.subtopics.map((subtopic: string, idx: number) => (
                            <div key={idx} className="flex items-center gap-2 text-sm text-purple-200">
                              <ArrowRight className="w-4 h-4 text-purple-400" />
                              {subtopic}
                            </div>
                          ))}
                        </div>

                        {/* Resources */}
                        <div className="flex flex-wrap gap-2 mb-4">
                          {topic.resources.map((resource: any, idx: number) => (
                            <span
                              key={idx}
                              className="px-3 py-1 rounded-full bg-white/10 text-purple-200 text-xs border border-white/20"
                            >
                              {resource}
                            </span>
                          ))}
                        </div>

                        {/* Project */}
                        {topic.project && (
                          <div className="bg-purple-500/20 rounded-lg p-4 border border-purple-500/30">
                            <div className="flex items-start gap-2">
                              <Code className="w-5 h-5 text-purple-400 mt-0.5" />
                              <div>
                                <h4 className="text-white font-semibold mb-1">Project: {topic.project.title}</h4>
                                <p className="text-purple-200 text-sm">{topic.project.description}</p>
                              </div>
                            </div>
                          </div>
                        )}

                        {/* Time estimate */}
                        <div className="mt-4 text-sm text-purple-300">
                          <strong>Estimated time:</strong> {topic.timeEstimate}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Phase Projects */}
            {phase.mainProject && (
              <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 backdrop-blur-lg rounded-2xl p-6 border border-purple-500/30">
                <div className="flex items-start gap-4">
                  <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-full p-3">
                    <Briefcase className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white mb-2">Phase Capstone Project</h3>
                    <p className="text-xl text-purple-300 mb-3">{phase.mainProject.title}</p>
                    <p className="text-purple-200 mb-4">{phase.mainProject.description}</p>
                    <div className="space-y-2">
                      {phase.mainProject.requirements.map((req: string, idx: number) => (
                        <div key={idx} className="flex items-center gap-2 text-purple-200">
                          <CheckCircle2 className="w-4 h-4 text-green-400" />
                          {req}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        );
      })}

      {/* Additional Resources */}
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
        <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
          <BookOpen className="w-6 h-6 text-purple-400" />
          Recommended Learning Resources
        </h3>
        <div className="grid md:grid-cols-2 gap-4">
          {roadmap.resources.map((resource: any, idx: number) => (
            <div key={idx} className="bg-white/5 rounded-lg p-4 border border-white/10">
              <h4 className="text-white font-semibold mb-2">{resource.category}</h4>
              <ul className="space-y-1">
                {resource.items.map((item: string, itemIdx: number) => (
                  <li key={itemIdx} className="text-purple-200 text-sm">
                    • {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Action Items */}
      <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 backdrop-blur-lg rounded-2xl p-6 border border-purple-500/30">
        <h3 className="text-xl font-bold text-white mb-4">Next Steps to Get Started</h3>
        <div className="space-y-3">
          {roadmap.nextSteps.map((step: string, idx: number) => (
            <div key={idx} className="flex items-start gap-3">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center text-white font-semibold">
                {idx + 1}
              </div>
              <p className="text-purple-200 pt-1">{step}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function generateRoadmap(data: any) {
  const isAIMLFocused =
    data.areaOfInterest.includes("AI & Machine Learning") ||
    data.areaOfInterest.includes("Computer Vision") ||
    data.areaOfInterest.includes("Natural Language Processing");

  const isRoboticsFocused = data.areaOfInterest.includes("Robotics & Automation");

  const isWebFocused =
    data.areaOfInterest.includes("Web Development") ||
    data.careerGoal.includes("Full-Stack") ||
    data.careerGoal.includes("Frontend") ||
    data.careerGoal.includes("Backend");

  // Phase 1: Foundation
  const phase1Topics = [
    {
      id: "p1-programming-fundamentals",
      title: "Programming Fundamentals",
      description: "Master the core concepts that apply to all programming languages",
      subtopics: [
        "Variables, data types, and operators",
        "Control flow (if/else, loops, switch)",
        "Functions and scope",
        "Data structures (arrays, objects, lists)",
        "Problem-solving strategies",
      ],
      resources: ["Python Crash Course", "freeCodeCamp", "Codecademy", "LeetCode Easy Problems"],
      timeEstimate: data.currentLevel === "beginner" ? "3-4 weeks" : "1-2 weeks",
      project: {
        title: "CLI Task Manager",
        description: "Build a command-line todo application with file persistence",
      },
    },
    {
      id: "p1-version-control",
      title: "Git & Version Control",
      description: "Learn the industry-standard tool for code management and collaboration",
      subtopics: [
        "Git basics: init, add, commit, push, pull",
        "Branching and merging strategies",
        "GitHub workflow and collaboration",
        "Pull requests and code review",
        "Resolving merge conflicts",
      ],
      resources: ["Pro Git Book", "GitHub Learning Lab", "Git Immersion"],
      timeEstimate: "1 week",
      project: {
        title: "Portfolio Repository",
        description: "Set up a GitHub profile with proper README and project documentation",
      },
    },
    {
      id: "p1-web-basics",
      title: "Web Development Fundamentals",
      description: "Understand how the web works and build your first websites",
      subtopics: [
        "HTML5 structure and semantics",
        "CSS styling and layouts (Flexbox, Grid)",
        "Responsive design principles",
        "JavaScript DOM manipulation",
        "Browser DevTools debugging",
      ],
      resources: ["MDN Web Docs", "CSS Tricks", "JavaScript.info", "Responsive Web Design Course"],
      timeEstimate: "2-3 weeks",
      project: {
        title: "Personal Portfolio Website",
        description: "Create a fully responsive portfolio site showcasing your projects and skills",
      },
    },
  ];

  // Phase 2: Intermediate Development
  const phase2Topics = [];

  if (isWebFocused) {
    phase2Topics.push(
      {
        id: "p2-modern-javascript",
        title: "Modern JavaScript (ES6+)",
        description: "Master modern JavaScript features used in professional development",
        subtopics: [
          "Arrow functions, destructuring, spread/rest",
          "Promises and async/await",
          "Modules and imports",
          "Array methods (map, filter, reduce)",
          "Error handling and debugging",
        ],
        resources: ["You Don't Know JS", "JavaScript30", "Eloquent JavaScript"],
        timeEstimate: "2 weeks",
        project: {
          title: "Weather Dashboard API",
          description: "Build an app that fetches and displays weather data from multiple sources",
        },
      },
      {
        id: "p2-react",
        title: "React & Component-Based Architecture",
        description: "Learn the most popular frontend library for building UIs",
        subtopics: [
          "Components, props, and state",
          "Hooks (useState, useEffect, useContext)",
          "React Router for navigation",
          "State management patterns",
          "Performance optimization",
        ],
        resources: ["React Docs", "Full Stack Open", "Epic React", "React Hooks Course"],
        timeEstimate: "3-4 weeks",
        project: {
          title: "E-commerce Product Catalog",
          description: "Build a shopping interface with cart, filters, and product details",
        },
      }
    );
  }

  phase2Topics.push(
    {
      id: "p2-backend-apis",
      title: "Backend Development & RESTful APIs",
      description: "Build server-side applications and APIs",
      subtopics: [
        "Node.js & Express.js fundamentals",
        "RESTful API design principles",
        "Authentication & authorization (JWT)",
        "Database integration (SQL/NoSQL)",
        "API security best practices",
      ],
      resources: ["Node.js Documentation", "Express.js Guide", "REST API Tutorial", "Postman"],
      timeEstimate: "3 weeks",
      project: {
        title: "Blog API with Authentication",
        description: "Create a full REST API for a blog with user authentication and CRUD operations",
      },
    },
    {
      id: "p2-databases",
      title: "Database Design & Management",
      description: "Store and query data efficiently",
      subtopics: [
        "SQL fundamentals (PostgreSQL/MySQL)",
        "Database design and normalization",
        "ORMs (Prisma, Sequelize)",
        "NoSQL with MongoDB",
        "Query optimization",
      ],
      resources: ["PostgreSQL Tutorial", "MongoDB University", "SQL Zoo", "Database Design Course"],
      timeEstimate: "2-3 weeks",
      project: {
        title: "Social Media Database Schema",
        description: "Design and implement a normalized database for a social platform",
      },
    }
  );

  // Phase 3: Advanced & Specialization
  const phase3Topics = [];

  if (isAIMLFocused) {
    phase3Topics.push(
      {
        id: "p3-python-ml",
        title: "Python for Data Science & ML",
        description: "Master the essential Python libraries for machine learning",
        subtopics: [
          "NumPy for numerical computing",
          "Pandas for data manipulation",
          "Matplotlib & Seaborn for visualization",
          "Jupyter notebooks workflow",
          "Data cleaning and preprocessing",
        ],
        resources: ["Python Data Science Handbook", "Kaggle Learn", "DataCamp", "Fast.ai"],
        timeEstimate: "3 weeks",
        project: {
          title: "Exploratory Data Analysis",
          description: "Analyze a real-world dataset and create insightful visualizations",
        },
      },
      {
        id: "p3-machine-learning",
        title: "Machine Learning Fundamentals",
        description: "Understand core ML algorithms and when to use them",
        subtopics: [
          "Supervised vs unsupervised learning",
          "Linear & logistic regression",
          "Decision trees and random forests",
          "Model evaluation metrics",
          "Train/test split and cross-validation",
        ],
        resources: ["Scikit-learn Documentation", "Andrew Ng ML Course", "Hands-On ML Book"],
        timeEstimate: "4 weeks",
        project: {
          title: "Predictive Model",
          description: "Build and deploy a model to predict outcomes from real data",
        },
      },
      {
        id: "p3-deep-learning",
        title: "Deep Learning & Neural Networks",
        description: "Build neural networks for complex pattern recognition",
        subtopics: [
          "Neural network architecture",
          "TensorFlow & PyTorch basics",
          "CNNs for image processing",
          "RNNs and LSTMs for sequences",
          "Transfer learning",
        ],
        resources: ["Deep Learning Specialization", "PyTorch Tutorials", "Fast.ai Course"],
        timeEstimate: "5 weeks",
        project: {
          title: "Image Classification System",
          description: "Train a CNN to classify images with high accuracy",
        },
      }
    );
  }

  if (isRoboticsFocused) {
    phase3Topics.push(
      {
        id: "p3-robotics-fundamentals",
        title: "Robotics Programming Fundamentals",
        description: "Learn to program robots and understand robotic systems",
        subtopics: [
          "ROS (Robot Operating System) basics",
          "Sensor integration and data processing",
          "Motor control and actuation",
          "Path planning algorithms",
          "Simulation with Gazebo",
        ],
        resources: ["ROS Tutorials", "Programming Robots Book", "Robotics Specialization"],
        timeEstimate: "4 weeks",
        project: {
          title: "Autonomous Navigation Robot",
          description: "Program a simulated robot to navigate obstacles autonomously",
        },
      },
      {
        id: "p3-computer-vision",
        title: "Computer Vision for Robotics",
        description: "Enable robots to perceive and understand their environment",
        subtopics: [
          "OpenCV fundamentals",
          "Image processing techniques",
          "Object detection and tracking",
          "Camera calibration",
          "3D vision and depth sensing",
        ],
        resources: ["OpenCV Documentation", "Computer Vision Course", "YOLO Tutorial"],
        timeEstimate: "3 weeks",
        project: {
          title: "Object Detection System",
          description: "Build a real-time object detection system using camera feed",
        },
      }
    );
  }

  if (isWebFocused) {
    phase3Topics.push({
      id: "p3-fullstack-app",
      title: "Full-Stack Application Development",
      description: "Build complete, production-ready web applications",
      subtopics: [
        "Next.js or similar meta-framework",
        "Type safety with TypeScript",
        "State management (Redux, Zustand)",
        "Testing (Jest, React Testing Library)",
        "CI/CD pipelines",
      ],
      resources: ["Next.js Documentation", "TypeScript Handbook", "Testing JavaScript"],
      timeEstimate: "4 weeks",
      project: {
        title: "Full-Stack SaaS Application",
        description: "Build a complete app with auth, payments, and user dashboard",
      },
    });
  }

  // Phase 4: Professional & Production
  const phase4Topics = [
    {
      id: "p4-system-design",
      title: "System Design & Architecture",
      description: "Design scalable, maintainable systems",
      subtopics: [
        "Microservices vs monolith",
        "Load balancing and caching",
        "Database scaling strategies",
        "Message queues and event-driven architecture",
        "API design patterns",
      ],
      resources: ["System Design Primer", "Designing Data-Intensive Applications", "Grokking System Design"],
      timeEstimate: "3 weeks",
      project: null,
    },
    {
      id: "p4-devops",
      title: "DevOps & Cloud Deployment",
      description: "Deploy and maintain applications in production",
      subtopics: [
        "Docker containerization",
        "Kubernetes orchestration",
        "AWS/Azure/GCP fundamentals",
        "Monitoring and logging",
        "Infrastructure as Code",
      ],
      resources: ["Docker Documentation", "Kubernetes Basics", "AWS Free Tier", "Terraform Tutorials"],
      timeEstimate: "4 weeks",
      project: {
        title: "Containerized Microservices",
        description: "Deploy a multi-service application using Docker and Kubernetes",
      },
    },
    {
      id: "p4-interview-prep",
      title: "Technical Interview Preparation",
      description: "Master coding interviews and land your dream job",
      subtopics: [
        "Data structures & algorithms",
        "LeetCode problem patterns",
        "System design interviews",
        "Behavioral interview techniques",
        "Resume and portfolio optimization",
      ],
      resources: ["Cracking the Coding Interview", "LeetCode", "Pramp", "AlgoExpert"],
      timeEstimate: "4-6 weeks",
      project: {
        title: "Interview Portfolio",
        description: "Compile your best projects with detailed case studies and live demos",
      },
    },
  ];

  const phases = [
    {
      id: "phase1",
      name: "Phase 1: Foundation",
      description: "Build a solid foundation in programming and web development",
      duration: data.currentLevel === "beginner" ? "6-8 weeks" : "3-4 weeks",
      focus: "Core programming concepts, Git, and web basics",
      icon: <BookOpen className="w-6 h-6 text-white" />,
      topics: phase1Topics,
      mainProject: {
        title: "Personal Portfolio + 3 Mini Projects",
        description: "Create a portfolio website showcasing three functional projects demonstrating your skills",
        requirements: [
          "Responsive design working on all devices",
          "Clean, semantic HTML and CSS",
          "JavaScript interactivity",
          "Hosted on GitHub Pages or Vercel",
          "Professional README documentation",
        ],
      },
    },
    {
      id: "phase2",
      name: "Phase 2: Intermediate Skills",
      description: "Master modern frameworks and backend development",
      duration: "8-12 weeks",
      focus: "React, Node.js, databases, and API development",
      icon: <Code className="w-6 h-6 text-white" />,
      topics: phase2Topics,
      mainProject: {
        title: "Full-Stack CRUD Application",
        description: "Build a complete web application with frontend and backend",
        requirements: [
          "User authentication and authorization",
          "Database with proper relationships",
          "RESTful API with full CRUD operations",
          "Modern frontend framework (React)",
          "Deployed to cloud platform",
        ],
      },
    },
    {
      id: "phase3",
      name: "Phase 3: Advanced & Specialization",
      description: `Deep dive into ${
        isAIMLFocused ? "AI/ML" : isRoboticsFocused ? "Robotics" : "full-stack development"
      }`,
      duration: "10-16 weeks",
      focus: isAIMLFocused
        ? "Machine learning, neural networks, and AI applications"
        : isRoboticsFocused
        ? "Robotics programming, sensors, and automation"
        : "Advanced web development and architecture",
      icon: <Target className="w-6 h-6 text-white" />,
      topics: phase3Topics,
      mainProject: {
        title: isAIMLFocused
          ? "End-to-End ML Project"
          : isRoboticsFocused
          ? "Autonomous Robot System"
          : "Production-Grade SaaS Application",
        description: isAIMLFocused
          ? "Train, evaluate, and deploy a machine learning model solving a real problem"
          : isRoboticsFocused
          ? "Build a robot that can navigate and perform tasks autonomously"
          : "Create a scalable application with payments, admin panel, and analytics",
        requirements: isAIMLFocused
          ? [
              "Data collection and preprocessing pipeline",
              "Model training with proper validation",
              "Web interface for predictions",
              "Model deployment to cloud",
              "Documentation and reproducibility",
            ]
          : isRoboticsFocused
          ? [
              "Sensor integration and processing",
              "Autonomous navigation algorithm",
              "Computer vision for object detection",
              "Real-time control system",
              "Simulation and testing",
            ]
          : [
              "Stripe payment integration",
              "Admin dashboard with analytics",
              "Email notifications",
              "Search and filtering",
              "Performance optimization",
            ],
      },
    },
    {
      id: "phase4",
      name: "Phase 4: Professional & Job-Ready",
      description: "Production skills, system design, and interview mastery",
      duration: "8-12 weeks",
      focus: "DevOps, cloud deployment, system design, and interview prep",
      icon: <Briefcase className="w-6 h-6 text-white" />,
      topics: phase4Topics,
      mainProject: {
        title: "Career-Launch Portfolio",
        description: "Create a comprehensive portfolio and prepare for technical interviews",
        requirements: [
          "3-5 polished, deployed projects",
          "Technical blog posts or case studies",
          "Open-source contributions",
          "LeetCode profile with 100+ problems solved",
          "Mock interview practice completed",
        ],
      },
    },
  ];

  const resources = [
    {
      category: "Online Platforms",
      items: [
        "freeCodeCamp - Free comprehensive curriculum",
        "Udemy - Affordable project-based courses",
        "Coursera - University-level content",
        "Frontend Masters - Advanced web development",
      ],
    },
    {
      category: "Practice Coding",
      items: [
        "LeetCode - Interview problems",
        "HackerRank - Skill-based challenges",
        "Codewars - Community challenges",
        "Project Euler - Math problems",
      ],
    },
    {
      category: "Documentation",
      items: ["MDN Web Docs", "DevDocs.io", "Official framework docs", "Stack Overflow"],
    },
    {
      category: "Communities",
      items: ["GitHub Discussions", "Dev.to", "Reddit (r/learnprogramming)", "Discord dev servers"],
    },
  ];

  const nextSteps = [
    `Start with ${phases[0].topics[0].title} - commit ${data.timePerWeek} hours per week`,
    "Set up your development environment (VS Code, Git, Node.js)",
    "Create a GitHub account and start building your profile",
    "Join developer communities for support and networking",
    "Build projects alongside learning - don't just watch tutorials",
    "Track your progress and celebrate small wins",
    "Review and adjust this roadmap monthly based on your progress",
  ];

  return {
    phases,
    resources,
    nextSteps,
  };
}
