import { CheckCircle, XCircle, AlertTriangle, ArrowRight, Download } from "lucide-react";
import { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function RiskAssessment() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<{ [key: number]: string }>({});
  const [showResults, setShowResults] = useState(false);

  const questions = [
    {
      category: "Data Protection",
      question: "Does your organization have a documented data protection policy?",
      options: ["Yes, comprehensive", "Yes, basic", "In development", "No"]
    },
    {
      category: "Access Control",
      question: "Do you implement multi-factor authentication (MFA) for all users?",
      options: ["Yes, for all", "Yes, for some", "Planning to", "No"]
    },
    {
      category: "Incident Response",
      question: "Do you have a documented incident response plan?",
      options: ["Yes, tested regularly", "Yes, but not tested", "In development", "No"]
    },
    {
      category: "Employee Training",
      question: "How often do employees receive security awareness training?",
      options: ["Quarterly or more", "Annually", "Occasionally", "Never"]
    },
    {
      category: "Compliance",
      question: "Are you compliant with relevant regulations (GDPR, SOC 2, etc.)?",
      options: ["Fully compliant", "Partially compliant", "Working towards", "Not sure"]
    },
    {
      category: "Vendor Management",
      question: "Do you assess security risks of third-party vendors?",
      options: ["Comprehensive assessment", "Basic assessment", "Informal review", "No assessment"]
    },
    {
      category: "Backup & Recovery",
      question: "How often are backups tested for restoration?",
      options: ["Monthly or more", "Quarterly", "Annually", "Never tested"]
    },
    {
      category: "Encryption",
      question: "Do you encrypt sensitive data at rest and in transit?",
      options: ["Yes, all data", "Yes, critical data", "Partially", "No"]
    },
    {
      category: "Network Security",
      question: "Do you use network segmentation and firewalls?",
      options: ["Advanced setup", "Basic setup", "Limited", "No"]
    },
    {
      category: "Monitoring",
      question: "Do you have 24/7 security monitoring in place?",
      options: ["Yes, automated", "Yes, manual", "Business hours only", "No"]
    }
  ];

  const handleAnswer = (answer: string) => {
    setAnswers({ ...answers, [currentStep]: answer });
    if (currentStep < questions.length - 1) {
      setTimeout(() => setCurrentStep(currentStep + 1), 300);
    }
  };

  const calculateScore = () => {
    let score = 0;
    Object.values(answers).forEach((answer) => {
      if (answer.includes("Yes, comprehensive") || answer.includes("Yes, for all") || answer.includes("Yes, tested") || answer.includes("Quarterly") || answer.includes("Fully") || answer.includes("Comprehensive") || answer.includes("Monthly") || answer.includes("Advanced") || answer.includes("automated")) {
        score += 4;
      } else if (answer.includes("Yes, basic") || answer.includes("Yes, for some") || answer.includes("Yes, but not") || answer.includes("Annually") || answer.includes("Partially") || answer.includes("Basic") || answer.includes("Quarterly") || answer.includes("critical") || answer.includes("manual")) {
        score += 3;
      } else if (answer.includes("In development") || answer.includes("Planning") || answer.includes("Working") || answer.includes("Occasionally") || answer.includes("Informal") || answer.includes("Limited") || answer.includes("Business hours")) {
        score += 2;
      } else {
        score += 1;
      }
    });
    return score;
  };

  const getScoreLevel = (score: number) => {
    const maxScore = questions.length * 4;
    const percentage = (score / maxScore) * 100;
    
    if (percentage >= 80) return { level: "Excellent", color: "green", icon: <CheckCircle className="w-12 h-12" /> };
    if (percentage >= 60) return { level: "Good", color: "blue", icon: <CheckCircle className="w-12 h-12" /> };
    if (percentage >= 40) return { level: "Needs Improvement", color: "orange", icon: <AlertTriangle className="w-12 h-12" /> };
    return { level: "Critical", color: "red", icon: <XCircle className="w-12 h-12" /> };
  };

  const handleSubmit = () => {
    setShowResults(true);
  };

  const score = calculateScore();
  const maxScore = questions.length * 4;
  const percentage = Math.round((score / maxScore) * 100);
  const scoreLevel = getScoreLevel(score);

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {!showResults ? (
        <>
          {/* Hero Section */}
          <section className="pt-32 pb-12 bg-black">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-4xl">
                <div className="inline-block px-4 py-2 bg-orange-500/20 border border-orange-500 rounded-full text-orange-500 text-sm mb-6">
                  Free Assessment
                </div>
                <h1 className="text-5xl lg:text-6xl font-bold text-white mb-6">
                  Digital Risk <span className="text-orange-500">Assessment</span>
                </h1>
                <p className="text-xl text-gray-300">
                  Take our free 10-question assessment to evaluate your organization's digital risk posture and receive personalized recommendations.
                </p>
              </div>
            </div>
          </section>

          {/* Progress Bar */}
          <section className="py-4 bg-gray-50 border-b border-gray-200">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-semibold text-gray-700">
                  Question {currentStep + 1} of {questions.length}
                </span>
                <span className="text-sm text-gray-600">
                  {Math.round(((currentStep + 1) / questions.length) * 100)}% Complete
                </span>
              </div>
              <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-orange-500 transition-all duration-300"
                  style={{ width: `${((currentStep + 1) / questions.length) * 100}%` }}
                />
              </div>
            </div>
          </section>

          {/* Question */}
          <section className="py-16">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="mb-8">
                <div className="inline-block px-3 py-1 bg-orange-500/10 text-orange-500 text-sm rounded-full mb-4">
                  {questions[currentStep].category}
                </div>
                <h2 className="text-3xl font-bold text-black mb-6">
                  {questions[currentStep].question}
                </h2>
              </div>

              <div className="space-y-4">
                {questions[currentStep].options.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleAnswer(option)}
                    className={`w-full p-6 text-left rounded-xl border-2 transition-all ${
                      answers[currentStep] === option
                        ? "border-orange-500 bg-orange-500/5"
                        : "border-gray-200 hover:border-orange-500 bg-white"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-semibold text-black">{option}</span>
                      {answers[currentStep] === option && (
                        <div className="w-6 h-6 bg-orange-500 text-white rounded-full flex items-center justify-center">
                          ✓
                        </div>
                      )}
                    </div>
                  </button>
                ))}
              </div>

              <div className="flex justify-between items-center mt-8">
                <button
                  onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
                  disabled={currentStep === 0}
                  className="px-6 py-3 text-gray-600 hover:text-black disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  ← Previous
                </button>
                {currentStep === questions.length - 1 && answers[currentStep] ? (
                  <button
                    onClick={handleSubmit}
                    className="px-8 py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-lg transition-colors inline-flex items-center gap-2"
                  >
                    View Results
                    <ArrowRight className="w-5 h-5" />
                  </button>
                ) : (
                  <button
                    onClick={() => setCurrentStep(Math.min(questions.length - 1, currentStep + 1))}
                    disabled={!answers[currentStep]}
                    className="px-8 py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center gap-2"
                  >
                    Next
                    <ArrowRight className="w-5 h-5" />
                  </button>
                )}
              </div>
            </div>
          </section>
        </>
      ) : (
        <>
          {/* Results Section */}
          <section className="pt-32 pb-20 bg-gradient-to-br from-black to-gray-900">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center text-white mb-12">
                <h1 className="text-5xl font-bold mb-4">Your Assessment Results</h1>
                <p className="text-xl text-gray-300">Here's how your organization scores</p>
              </div>

              <div className="max-w-4xl mx-auto">
                <div className="bg-white rounded-2xl p-8 mb-8 text-center">
                  <div className={`inline-flex items-center justify-center w-20 h-20 rounded-full mb-4 ${
                    scoreLevel.color === "green" ? "bg-green-500/10 text-green-500" :
                    scoreLevel.color === "blue" ? "bg-blue-500/10 text-blue-500" :
                    scoreLevel.color === "orange" ? "bg-orange-500/10 text-orange-500" :
                    "bg-red-500/10 text-red-500"
                  }`}>
                    {scoreLevel.icon}
                  </div>
                  <h2 className="text-4xl font-bold text-black mb-2">{percentage}%</h2>
                  <div className={`text-2xl font-semibold mb-4 ${
                    scoreLevel.color === "green" ? "text-green-500" :
                    scoreLevel.color === "blue" ? "text-blue-500" :
                    scoreLevel.color === "orange" ? "text-orange-500" :
                    "text-red-500"
                  }`}>
                    {scoreLevel.level}
                  </div>
                  <p className="text-gray-600">
                    You scored {score} out of {maxScore} points
                  </p>
                </div>

                <div className="bg-white rounded-2xl p-8 mb-8">
                  <h3 className="text-2xl font-bold text-black mb-6">Category Breakdown</h3>
                  <div className="space-y-4">
                    {questions.map((question, index) => {
                      const answer = answers[index];
                      let categoryScore = 1;
                      if (answer?.includes("Yes, comprehensive") || answer?.includes("Yes, for all") || answer?.includes("Yes, tested") || answer?.includes("Quarterly") || answer?.includes("Fully") || answer?.includes("Comprehensive") || answer?.includes("Monthly") || answer?.includes("Advanced") || answer?.includes("automated")) {
                        categoryScore = 4;
                      } else if (answer?.includes("Yes, basic") || answer?.includes("Yes, for some") || answer?.includes("Yes, but not") || answer?.includes("Annually") || answer?.includes("Partially") || answer?.includes("Basic") || answer?.includes("critical") || answer?.includes("manual")) {
                        categoryScore = 3;
                      } else if (answer?.includes("In development") || answer?.includes("Planning") || answer?.includes("Working") || answer?.includes("Occasionally") || answer?.includes("Informal") || answer?.includes("Limited") || answer?.includes("Business hours")) {
                        categoryScore = 2;
                      }

                      return (
                        <div key={index} className="border-b border-gray-200 pb-4 last:border-0">
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-semibold text-black">{question.category}</span>
                            <span className={`px-3 py-1 rounded-full text-sm ${
                              categoryScore === 4 ? "bg-green-500/10 text-green-600" :
                              categoryScore === 3 ? "bg-blue-500/10 text-blue-600" :
                              categoryScore === 2 ? "bg-orange-500/10 text-orange-600" :
                              "bg-red-500/10 text-red-600"
                            }`}>
                              {categoryScore}/4
                            </span>
                          </div>
                          <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                            <div
                              className={`h-full ${
                                categoryScore === 4 ? "bg-green-500" :
                                categoryScore === 3 ? "bg-blue-500" :
                                categoryScore === 2 ? "bg-orange-500" :
                                "bg-red-500"
                              }`}
                              style={{ width: `${(categoryScore / 4) * 100}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl p-8 text-white text-center">
                  <h3 className="text-2xl font-bold mb-4">Ready to Improve Your Score?</h3>
                  <p className="text-white/90 mb-6">
                    Our experts can help you address these gaps and build a comprehensive digital risk management program.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <button className="px-8 py-4 bg-white text-orange-500 hover:bg-gray-100 rounded-lg transition-colors inline-flex items-center justify-center gap-2">
                      Schedule Consultation
                      <ArrowRight className="w-5 h-5" />
                    </button>
                    <button className="px-8 py-4 bg-black/20 hover:bg-black/30 border border-white/30 rounded-lg transition-colors inline-flex items-center justify-center gap-2">
                      <Download className="w-5 h-5" />
                      Download Report
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </>
      )}

      <Footer />
    </div>
  );
}
