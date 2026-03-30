import { 
  GraduationCap, 
  BookOpen, 
  Award, 
  Users, 
  Clock,
  CheckCircle,
  ArrowRight,
  Star,
  Shield,
  Target,
  TrendingUp,
  Search,
  Filter
} from "lucide-react";
import { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export default function Academy() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedLevel, setSelectedLevel] = useState("all");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [compareList, setCompareList] = useState<number[]>([]);
  const [showComparison, setShowComparison] = useState(false);

  const categories = [
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Cybersecurity Fundamentals",
      courses: 12,
      description: "Build foundational knowledge in cyber risk and security principles"
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Risk Management",
      courses: 15,
      description: "Master enterprise risk management frameworks and methodologies"
    },
    {
      icon: <BookOpen className="w-8 h-8" />,
      title: "Compliance & Governance",
      courses: 10,
      description: "Navigate regulatory requirements and governance frameworks"
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Advanced Specializations",
      courses: 8,
      description: "AI risk, cloud security, and emerging technology risks"
    }
  ];

  const programs = [
    {
      title: "Certified Digital Risk Professional",
      level: "Professional",
      duration: "12 Weeks",
      students: "2,500+",
      rating: 4.9,
      description: "Comprehensive certification covering all aspects of digital risk management, from fundamentals to advanced strategies.",
      skills: ["Risk Assessment", "Cyber Resilience", "Compliance", "Incident Response"],
      image: "https://images.unsplash.com/photo-1768224656445-33d078c250b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjeWJlcnNlY3VyaXR5JTIwZGlnaXRhbCUyMG5ldHdvcmt8ZW58MXx8fHwxNzc0NzU5MDg3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      frameworks: ["NIST CSF", "ISO 27001", "COBIT"]
    },
    {
      title: "AI Risk Management Specialist",
      level: "Advanced",
      duration: "8 Weeks",
      students: "1,200+",
      rating: 4.8,
      description: "Deep dive into AI governance, ethical considerations, and risk mitigation strategies for AI-driven organizations.",
      skills: ["AI Governance", "Ethical AI", "Model Risk", "Regulatory Compliance"],
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwYW5hbHl0aWNzJTIwZGFzaGJvYXJkfGVufDF8fHx8MTc3NDc1NTAyOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      frameworks: ["EU AI Act", "NIST AI RMF"]
    },
    {
      title: "Cyber Resilience Officer",
      level: "Intermediate",
      duration: "10 Weeks",
      students: "1,800+",
      rating: 4.9,
      description: "Learn to design and implement cyber resilience programs that protect and ensure business continuity.",
      skills: ["Business Continuity", "Incident Management", "Recovery Planning", "Crisis Communication"],
      image: "https://images.unsplash.com/photo-1764712097764-94caf81dd1b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyaXNrJTIwbWFuYWdlbWVudCUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzc0ODAwNjE0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      frameworks: ["ISO 22301", "BCI Standards"]
    },
    {
      title: "Regulatory Compliance Expert",
      level: "Intermediate",
      duration: "10 Weeks",
      students: "2,100+",
      rating: 4.7,
      description: "Master global regulatory frameworks including GDPR, SOC2, and industry-specific compliance requirements.",
      skills: ["GDPR Compliance", "SOC 2", "Audit Management", "Policy Development"],
      image: "https://images.unsplash.com/photo-1758691736067-b309ee3ef7b9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB0cmFpbmluZyUyMGNsYXNzcm9vbXxlbnwxfHx8fDE3NzQ3ODE3Mjh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      frameworks: ["GDPR", "SOC 2", "ISO 27701"]
    },
    {
      title: "Cloud Security Architect",
      level: "Advanced",
      duration: "12 Weeks",
      students: "1,500+",
      rating: 4.8,
      description: "Design and secure cloud infrastructures with focus on multi-cloud environments and zero-trust architecture.",
      skills: ["Cloud Architecture", "Zero Trust", "Identity Management", "DevSecOps"],
      image: "https://images.unsplash.com/photo-1768224656445-33d078c250b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjeWJlcnNlY3VyaXR5JTIwZGlnaXRhbCUyMG5ldHdvcmt8ZW58MXx8fHwxNzc0NzU5MDg3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      frameworks: ["CSA CCM", "NIST 800-53"]
    },
    {
      title: "Enterprise Risk Management",
      level: "Professional",
      duration: "10 Weeks",
      students: "1,900+",
      rating: 4.9,
      description: "Comprehensive program covering strategic risk management, framework implementation, and board reporting.",
      skills: ["Strategic Risk", "ERM Frameworks", "Board Reporting", "Risk Culture"],
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwYW5hbHl0aWNzJTIwZGFzaGJvYXJkfGVufDF8fHx8MTc3NDc1NTAyOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      frameworks: ["COSO ERM", "ISO 31000"]
    }
  ];

  const learningOutcomes = [
    "Master globally recognized risk management frameworks",
    "Develop practical skills applicable to real-world scenarios",
    "Earn industry-recognized certifications",
    "Build a professional network with peers and experts",
    "Access lifetime learning resources and updates",
    "Gain confidence to lead risk management initiatives"
  ];

  const features = [
    {
      icon: <BookOpen className="w-6 h-6" />,
      title: "Expert-Led Instruction",
      description: "Learn from industry practitioners with decades of experience"
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Interactive Learning",
      description: "Engage with case studies, simulations, and group projects"
    },
    {
      icon: <Award className="w-6 h-6" />,
      title: "Industry Recognition",
      description: "Certifications valued by top employers worldwide"
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Flexible Schedule",
      description: "Self-paced learning with live sessions and recorded content"
    }
  ];

  const handleAddToCompare = (id: number) => {
    if (compareList.includes(id)) {
      setCompareList(compareList.filter(item => item !== id));
    } else {
      setCompareList([...compareList, id]);
    }
  };

  const handleShowComparison = () => {
    setShowComparison(true);
  };

  const handleHideComparison = () => {
    setShowComparison(false);
  };

  const filteredPrograms = programs.filter(program => {
    const matchesSearch = program.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLevel = selectedLevel === "all" || program.level === selectedLevel;
    const matchesCategory = selectedCategory === "all" || categories.some(category => category.title === selectedCategory && program.frameworks.some(framework => category.frameworks.includes(framework)));
    return matchesSearch && matchesLevel && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-black">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-gradient-to-br from-orange-500 to-black"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl">
            <div className="inline-block px-4 py-2 bg-orange-500/20 border border-orange-500 rounded-full text-orange-500 text-sm mb-6">
              Academy Programs
            </div>
            <h1 className="text-5xl lg:text-6xl font-bold text-white mb-6">
              Transform Your Career in
              <span className="text-orange-500"> Digital Risk Management</span>
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              Industry-leading training programs and certifications designed to advance your expertise in digital risk, cybersecurity, and regulatory compliance.
            </p>
            <button className="px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white rounded-lg transition-colors inline-flex items-center gap-2">
              Browse Programs
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50 border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-orange-500 mb-2">5,000+</div>
              <div className="text-gray-600">Graduates Worldwide</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-orange-500 mb-2">45+</div>
              <div className="text-gray-600">Expert Courses</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-orange-500 mb-2">98%</div>
              <div className="text-gray-600">Completion Rate</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-orange-500 mb-2">4.9/5</div>
              <div className="text-gray-600">Average Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* Search & Filter */}
      <section className="py-8 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search programs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-orange-500 transition-colors"
              />
            </div>
            <div className="flex gap-4">
              <select
                value={selectedLevel}
                onChange={(e) => setSelectedLevel(e.target.value)}
                className="px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-orange-500 transition-colors"
              >
                <option value="all">All Levels</option>
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
                <option value="Professional">Professional</option>
              </select>
              {compareList.length > 0 && (
                <button
                  onClick={handleShowComparison}
                  className="px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-lg transition-colors whitespace-nowrap"
                >
                  Compare ({compareList.length})
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Modal */}
      {showComparison && compareList.length > 0 && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-6xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-black">Compare Programs</h2>
              <button
                onClick={handleHideComparison}
                className="w-10 h-10 bg-gray-100 hover:bg-gray-200 rounded-lg flex items-center justify-center transition-colors"
              >
                ✕
              </button>
            </div>
            <div className="p-6">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {compareList.map((index) => {
                  const program = programs[index];
                  return (
                    <div key={index} className="border-2 border-gray-200 rounded-xl p-6">
                      <h3 className="font-bold text-black mb-4">{program.title}</h3>
                      <div className="space-y-3 text-sm">
                        <div>
                          <div className="text-gray-600">Level:</div>
                          <div className="font-semibold">{program.level}</div>
                        </div>
                        <div>
                          <div className="text-gray-600">Duration:</div>
                          <div className="font-semibold">{program.duration}</div>
                        </div>
                        <div>
                          <div className="text-gray-600">Rating:</div>
                          <div className="font-semibold">{program.rating}/5 ⭐</div>
                        </div>
                        <div>
                          <div className="text-gray-600">Key Skills:</div>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {program.skills.map((skill, idx) => (
                              <span key={idx} className="px-2 py-1 bg-gray-100 text-xs rounded">
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div>
                          <div className="text-gray-600">Frameworks:</div>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {program.frameworks.map((framework, idx) => (
                              <span key={idx} className="px-2 py-1 bg-orange-500/10 text-orange-500 text-xs rounded">
                                {framework}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                      <button
                        onClick={() => handleAddToCompare(index)}
                        className="mt-4 w-full px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors text-sm"
                      >
                        Remove
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Categories Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-black mb-4">Program Categories</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Explore our comprehensive range of specialized training programs
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {categories.map((category, index) => (
              <div key={index} className="p-8 bg-white border-2 border-gray-200 hover:border-orange-500 rounded-2xl transition-all hover:shadow-xl group">
                <div className="w-16 h-16 bg-orange-500 text-white rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {category.icon}
                </div>
                <div className="text-sm text-orange-500 font-semibold mb-2">{category.courses} Courses</div>
                <h3 className="text-xl font-bold text-black mb-3">{category.title}</h3>
                <p className="text-gray-600">{category.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-black mb-4">Featured Programs</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Industry-recognized certifications that accelerate your career
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {filteredPrograms.map((program, index) => (
              <div key={index} className="bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-xl transition-all group">
                <div className="aspect-video overflow-hidden">
                  <ImageWithFallback 
                    src={program.image}
                    alt={program.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-8">
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="px-3 py-1 bg-black text-white text-sm rounded-full">{program.level}</span>
                    <span className="px-3 py-1 bg-orange-500/10 text-orange-500 text-sm rounded-full">{program.duration}</span>
                    <span className="px-3 py-1 bg-gray-100 text-gray-600 text-sm rounded-full flex items-center gap-1">
                      <Users className="w-3 h-3" />
                      {program.students}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold text-black mb-3">{program.title}</h3>
                  <div className="flex items-center gap-2 mb-4">
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`w-4 h-4 ${i < Math.floor(program.rating) ? 'fill-orange-500 text-orange-500' : 'text-gray-300'}`} />
                      ))}
                    </div>
                    <span className="text-sm text-gray-600">{program.rating}</span>
                  </div>
                  <p className="text-gray-600 mb-4">{program.description}</p>
                  
                  <div className="mb-4">
                    <div className="text-sm font-semibold text-black mb-2">Key Skills:</div>
                    <div className="flex flex-wrap gap-2">
                      {program.skills.map((skill, idx) => (
                        <span key={idx} className="px-3 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="mb-6">
                    <div className="text-sm font-semibold text-black mb-2">Framework Alignment:</div>
                    <div className="flex flex-wrap gap-2">
                      {program.frameworks.map((framework, idx) => (
                        <span key={idx} className="px-3 py-1 bg-orange-500/10 text-orange-500 text-xs rounded-full">
                          {framework}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex gap-2">
                    <button className="flex-1 px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-lg transition-colors">
                      Enroll Now
                    </button>
                    <button
                      onClick={() => handleAddToCompare(index)}
                      className={`px-6 py-3 border-2 rounded-lg transition-all ${
                        compareList.includes(index)
                          ? "bg-orange-500 border-orange-500 text-white"
                          : "border-gray-200 text-gray-600 hover:border-orange-500"
                      }`}
                    >
                      {compareList.includes(index) ? "✓" : "+"}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Outcomes */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-black mb-6">What You'll Achieve</h2>
              <p className="text-lg text-gray-600 mb-8">
                Our programs are designed to deliver tangible outcomes that advance your career and enhance your organization's risk posture.
              </p>
              <div className="space-y-4">
                {learningOutcomes.map((outcome, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-6 h-6 text-orange-500 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{outcome}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <div key={index} className="p-6 bg-gray-50 rounded-xl">
                  <div className="w-12 h-12 bg-orange-500 text-white rounded-lg flex items-center justify-center mb-4">
                    {feature.icon}
                  </div>
                  <h3 className="font-bold text-black mb-2">{feature.title}</h3>
                  <p className="text-sm text-gray-600">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Certification Section */}
      <section className="py-20 bg-black text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1758691736067-b309ee3ef7b9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB0cmFpbmluZyUyMGNsYXNzcm9vbXxlbnwxfHx8fDE3NzQ3ODE3Mjh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Professional Training"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-500/20 border border-orange-500 rounded-full text-orange-500 text-sm mb-6">
                <Award className="w-4 h-4" />
                Industry Recognition
              </div>
              <h2 className="text-4xl font-bold mb-6">Earn Prestigious Certifications</h2>
              <p className="text-xl text-gray-300 mb-6">
                Our certification programs are recognized by leading organizations and align with global standards including NIST, ISO, GDPR, and industry-specific frameworks.
              </p>
              <p className="text-gray-300 mb-8">
                Upon completion, you'll receive digital credentials that can be shared on LinkedIn and showcased to employers, demonstrating your expertise and commitment to professional excellence.
              </p>
              <button className="px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white rounded-lg transition-colors inline-flex items-center gap-2">
                View Certification Paths
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-orange-500 to-orange-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6">Start Your Learning Journey Today</h2>
            <p className="text-xl mb-8 opacity-90">
              Join thousands of professionals who have advanced their careers with our world-class training programs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-4 bg-white text-orange-500 hover:bg-gray-100 rounded-lg transition-colors inline-flex items-center justify-center gap-2">
                Enroll Now
                <ArrowRight className="w-5 h-5" />
              </button>
              <button className="px-8 py-4 bg-black/20 hover:bg-black/30 text-white border border-white/30 rounded-lg transition-colors">
                Download Course Catalog
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}