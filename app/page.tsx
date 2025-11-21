"use client";

import { useState } from "react";
import { AssessmentForm } from "./components/AssessmentForm";
import { RoadmapDisplay } from "./components/RoadmapDisplay";
import { Brain, Code, Bot, Rocket } from "lucide-react";

export default function Home() {
  const [currentStep, setCurrentStep] = useState<"welcome" | "assessment" | "roadmap">("welcome");
  const [assessmentData, setAssessmentData] = useState<any>(null);

  const handleStartAssessment = () => {
    setCurrentStep("assessment");
  };

  const handleAssessmentComplete = (data: any) => {
    setAssessmentData(data);
    setCurrentStep("roadmap");
  };

  const handleRestart = () => {
    setCurrentStep("welcome");
    setAssessmentData(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="container mx-auto px-4 py-8">
        {currentStep === "welcome" && (
          <div className="max-w-4xl mx-auto text-center space-y-8 pt-20">
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
                Your Personal Tech Mentor
              </h1>
              <p className="text-xl text-purple-200 max-w-2xl mx-auto">
                Get a customized learning roadmap designed by a Senior Tech Mentor with 15+ years of experience
              </p>
            </div>

            <div className="grid md:grid-cols-4 gap-6 mt-12">
              <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
                <Code className="w-12 h-12 text-purple-400 mx-auto mb-4" />
                <h3 className="text-white font-semibold mb-2">Coding</h3>
                <p className="text-purple-200 text-sm">Master programming languages and software development</p>
              </div>
              <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
                <Brain className="w-12 h-12 text-blue-400 mx-auto mb-4" />
                <h3 className="text-white font-semibold mb-2">AI & ML</h3>
                <p className="text-purple-200 text-sm">Learn artificial intelligence and machine learning</p>
              </div>
              <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
                <Bot className="w-12 h-12 text-green-400 mx-auto mb-4" />
                <h3 className="text-white font-semibold mb-2">Robotics</h3>
                <p className="text-purple-200 text-sm">Build and program intelligent robotic systems</p>
              </div>
              <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
                <Rocket className="w-12 h-12 text-pink-400 mx-auto mb-4" />
                <h3 className="text-white font-semibold mb-2">Career Ready</h3>
                <p className="text-purple-200 text-sm">Get job-ready with real-world projects</p>
              </div>
            </div>

            <button
              onClick={handleStartAssessment}
              className="mt-12 px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-lg font-semibold rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              Start Your Learning Journey
            </button>

            <div className="mt-8 text-purple-300 text-sm">
              <p>✓ Personalized roadmap based on your skills</p>
              <p>✓ Phase-by-phase progression from beginner to expert</p>
              <p>✓ Real-world projects and practical exercises</p>
            </div>
          </div>
        )}

        {currentStep === "assessment" && (
          <AssessmentForm onComplete={handleAssessmentComplete} />
        )}

        {currentStep === "roadmap" && assessmentData && (
          <RoadmapDisplay data={assessmentData} onRestart={handleRestart} />
        )}
      </div>
    </div>
  );
}
