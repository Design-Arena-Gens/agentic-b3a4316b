"use client";

import { useState } from "react";
import { ArrowRight, ArrowLeft } from "lucide-react";

interface AssessmentFormProps {
  onComplete: (data: any) => void;
}

export function AssessmentForm({ onComplete }: AssessmentFormProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    currentLevel: "",
    knownLanguages: [] as string[],
    learningGoal: "",
    careerGoal: "",
    timePerWeek: "",
    preferredLearningStyle: "",
    hasProjects: "",
    areaOfInterest: [] as string[],
  });

  const updateField = (field: string, value: any) => {
    setFormData({ ...formData, [field]: value });
  };

  const toggleArrayItem = (field: string, value: string) => {
    const current = formData[field as keyof typeof formData] as string[];
    if (current.includes(value)) {
      updateField(field, current.filter((item) => item !== value));
    } else {
      updateField(field, [...current, value]);
    }
  };

  const handleSubmit = () => {
    onComplete(formData);
  };

  const isStepValid = () => {
    switch (step) {
      case 1:
        return formData.currentLevel !== "";
      case 2:
        return formData.knownLanguages.length > 0 || formData.currentLevel === "beginner";
      case 3:
        return formData.learningGoal !== "";
      case 4:
        return formData.careerGoal !== "";
      case 5:
        return formData.timePerWeek !== "";
      case 6:
        return formData.preferredLearningStyle !== "";
      case 7:
        return formData.areaOfInterest.length > 0;
      default:
        return true;
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold text-white">Skills Assessment</h2>
            <span className="text-purple-300">Step {step} of 7</span>
          </div>
          <div className="w-full bg-white/20 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full transition-all"
              style={{ width: `${(step / 7) * 100}%` }}
            />
          </div>
        </div>

        <div className="space-y-6">
          {step === 1 && (
            <div>
              <h3 className="text-xl text-white mb-4">What's your current experience level?</h3>
              <div className="space-y-3">
                {["beginner", "intermediate", "advanced"].map((level) => (
                  <button
                    key={level}
                    onClick={() => updateField("currentLevel", level)}
                    className={`w-full p-4 rounded-lg text-left transition-all ${
                      formData.currentLevel === level
                        ? "bg-purple-500 text-white"
                        : "bg-white/10 text-purple-200 hover:bg-white/20"
                    }`}
                  >
                    <div className="font-semibold capitalize">{level}</div>
                    <div className="text-sm opacity-80">
                      {level === "beginner" && "New to programming or tech"}
                      {level === "intermediate" && "Some coding experience, built a few projects"}
                      {level === "advanced" && "Strong foundation, worked on complex projects"}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <h3 className="text-xl text-white mb-4">Which programming languages do you know?</h3>
              <p className="text-purple-300 text-sm mb-4">Select all that apply</p>
              <div className="grid grid-cols-2 gap-3">
                {["Python", "JavaScript", "Java", "C++", "C#", "Go", "Rust", "TypeScript", "Ruby", "PHP"].map(
                  (lang) => (
                    <button
                      key={lang}
                      onClick={() => toggleArrayItem("knownLanguages", lang)}
                      className={`p-3 rounded-lg transition-all ${
                        formData.knownLanguages.includes(lang)
                          ? "bg-purple-500 text-white"
                          : "bg-white/10 text-purple-200 hover:bg-white/20"
                      }`}
                    >
                      {lang}
                    </button>
                  )
                )}
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <h3 className="text-xl text-white mb-4">What's your primary learning goal?</h3>
              <div className="space-y-3">
                {[
                  { value: "job", label: "Get a job in tech", desc: "Focused on employability and interview prep" },
                  {
                    value: "skills",
                    label: "Build specific technical skills",
                    desc: "Master particular technologies or domains",
                  },
                  {
                    value: "projects",
                    label: "Build personal projects",
                    desc: "Create portfolio-worthy applications",
                  },
                  {
                    value: "transition",
                    label: "Career transition",
                    desc: "Switch from another field into tech",
                  },
                ].map((goal) => (
                  <button
                    key={goal.value}
                    onClick={() => updateField("learningGoal", goal.value)}
                    className={`w-full p-4 rounded-lg text-left transition-all ${
                      formData.learningGoal === goal.value
                        ? "bg-purple-500 text-white"
                        : "bg-white/10 text-purple-200 hover:bg-white/20"
                    }`}
                  >
                    <div className="font-semibold">{goal.label}</div>
                    <div className="text-sm opacity-80">{goal.desc}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 4 && (
            <div>
              <h3 className="text-xl text-white mb-4">What type of role interests you most?</h3>
              <div className="space-y-3">
                {[
                  "Full-Stack Developer",
                  "Frontend Developer",
                  "Backend Developer",
                  "AI/ML Engineer",
                  "Data Scientist",
                  "Robotics Engineer",
                  "DevOps Engineer",
                  "Mobile Developer",
                  "Not sure yet",
                ].map((role) => (
                  <button
                    key={role}
                    onClick={() => updateField("careerGoal", role)}
                    className={`w-full p-4 rounded-lg text-left transition-all ${
                      formData.careerGoal === role
                        ? "bg-purple-500 text-white"
                        : "bg-white/10 text-purple-200 hover:bg-white/20"
                    }`}
                  >
                    {role}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 5 && (
            <div>
              <h3 className="text-xl text-white mb-4">How much time can you commit per week?</h3>
              <div className="space-y-3">
                {[
                  { value: "5-10", label: "5-10 hours/week", desc: "Steady progress, balanced approach" },
                  { value: "10-20", label: "10-20 hours/week", desc: "Solid commitment, good pace" },
                  { value: "20-40", label: "20-40 hours/week", desc: "Fast track, intensive learning" },
                  { value: "40+", label: "40+ hours/week", desc: "Full-time, maximum acceleration" },
                ].map((time) => (
                  <button
                    key={time.value}
                    onClick={() => updateField("timePerWeek", time.value)}
                    className={`w-full p-4 rounded-lg text-left transition-all ${
                      formData.timePerWeek === time.value
                        ? "bg-purple-500 text-white"
                        : "bg-white/10 text-purple-200 hover:bg-white/20"
                    }`}
                  >
                    <div className="font-semibold">{time.label}</div>
                    <div className="text-sm opacity-80">{time.desc}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 6 && (
            <div>
              <h3 className="text-xl text-white mb-4">What's your preferred learning style?</h3>
              <div className="space-y-3">
                {[
                  { value: "video", label: "Video tutorials", desc: "Learn by watching and coding along" },
                  { value: "reading", label: "Reading documentation", desc: "Study docs and text-based resources" },
                  { value: "projects", label: "Building projects", desc: "Learn by doing and experimenting" },
                  { value: "mixed", label: "Mixed approach", desc: "Combination of all methods" },
                ].map((style) => (
                  <button
                    key={style.value}
                    onClick={() => updateField("preferredLearningStyle", style.value)}
                    className={`w-full p-4 rounded-lg text-left transition-all ${
                      formData.preferredLearningStyle === style.value
                        ? "bg-purple-500 text-white"
                        : "bg-white/10 text-purple-200 hover:bg-white/20"
                    }`}
                  >
                    <div className="font-semibold">{style.label}</div>
                    <div className="text-sm opacity-80">{style.desc}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 7 && (
            <div>
              <h3 className="text-xl text-white mb-4">Which areas interest you most?</h3>
              <p className="text-purple-300 text-sm mb-4">Select all that apply</p>
              <div className="grid grid-cols-2 gap-3">
                {[
                  "Web Development",
                  "Mobile Apps",
                  "AI & Machine Learning",
                  "Computer Vision",
                  "Natural Language Processing",
                  "Robotics & Automation",
                  "Cloud Computing",
                  "Blockchain",
                  "Game Development",
                  "Cybersecurity",
                ].map((area) => (
                  <button
                    key={area}
                    onClick={() => toggleArrayItem("areaOfInterest", area)}
                    className={`p-3 rounded-lg transition-all ${
                      formData.areaOfInterest.includes(area)
                        ? "bg-purple-500 text-white"
                        : "bg-white/10 text-purple-200 hover:bg-white/20"
                    }`}
                  >
                    {area}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="flex justify-between mt-8">
          <button
            onClick={() => setStep(Math.max(1, step - 1))}
            disabled={step === 1}
            className="flex items-center gap-2 px-6 py-3 rounded-lg bg-white/10 text-purple-200 hover:bg-white/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>

          {step < 7 ? (
            <button
              onClick={() => setStep(step + 1)}
              disabled={!isStepValid()}
              className="flex items-center gap-2 px-6 py-3 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              Next
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              disabled={!isStepValid()}
              className="px-8 py-3 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all font-semibold"
            >
              Generate My Roadmap
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
