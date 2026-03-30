import { 
  Shield, 
  FileCheck, 
  Brain, 
  Lock, 
  CheckCircle, 
  TrendingUp,
  Users,
  Target,
  Award,
  ArrowRight
} from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export default function Advisory() {
  const services = [
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Digital Risk Audits",
      description: "Comprehensive assessment of your digital risk landscape, identifying vulnerabilities and opportunities for improvement.",
      outcomes: ["Risk Identification", "Gap Analysis", "Actionable Recommendations"]
    },
    {
      icon: <Lock className="w-8 h-8" />,
      title: "Cyber Resilience Strategy",
      description: "Build robust defense mechanisms and recovery plans to ensure business continuity in the face of cyber threats.",
      outcomes: ["Incident Response Planning", "Business Continuity", "Recovery Strategies"]
    },
    {
      icon: <Brain className="w-8 h-8" />,
      title: "AI Risk Management",
      description: "Navigate the complex landscape of AI governance, ethical considerations, and regulatory requirements.",
      outcomes: ["AI Governance Framework", "Ethical Guidelines", "Risk Mitigation"]
    },
    {
      icon: <FileCheck className="w-8 h-8" />,
      title: "Regulatory Compliance",
      description: "Ensure alignment with global standards including GDPR, SOC2, ISO 27001, and industry-specific regulations.",
      outcomes: ["Compliance Mapping", "Policy Development", "Audit Support"]
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Risk Transformation",
      description: "Transform your risk management approach from reactive to proactive with strategic planning and implementation.",
      outcomes: ["Strategic Planning", "Process Optimization", "Culture Change"]
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Executive Advisory",
      description: "C-suite guidance on digital risk strategy, board reporting, and stakeholder communication.",
      outcomes: ["Board Reporting", "Strategic Guidance", "Leadership Development"]
    }
  ];

  const frameworks = [
    "NIST Cybersecurity Framework",
    "ISO 27001/27002",
    "GDPR & Data Protection",
    "SOC 2 Type II",
    "COBIT",
    "COSO ERM",
    "PCI DSS",
    "HIPAA"
  ];

  const process = [
    {
      step: "01",
      title: "Discovery & Assessment",
      description: "Deep dive into your current risk posture, processes, and regulatory requirements."
    },
    {
      step: "02",
      title: "Strategy Development",
      description: "Custom roadmap aligned with your business objectives and industry standards."
    },
    {
      step: "03",
      title: "Implementation Support",
      description: "Hands-on guidance to execute strategies and embed risk practices."
    },
    {
      step: "04",
      title: "Continuous Improvement",
      description: "Ongoing monitoring, optimization, and adaptation to emerging risks."
    }
  ];

  const caseStudies = [
    {
      industry: "Financial Services",
      challenge: "Needed to achieve SOC 2 compliance while managing rapid digital transformation",
      result: "Achieved full compliance in 6 months with zero audit findings",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwYW5hbHl0aWNzJTIwZGFzaGJvYXJkfGVufDF8fHx8MTc3NDc1NTAyOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      industry: "Healthcare Technology",
      challenge: "Complex HIPAA compliance requirements across multiple systems",
      result: "Implemented comprehensive compliance framework, reduced risk exposure by 75%",
      image: "https://images.unsplash.com/photo-1764712097764-94caf81dd1b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyaXNrJTIwbWFuYWdlbWVudCUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzc0ODAwNjE0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      industry: "E-commerce Platform",
      challenge: "Managing AI-driven personalization while ensuring data privacy",
      result: "Developed AI governance framework, maintained GDPR compliance",
      image: "https://images.unsplash.com/photo-1768224656445-33d078c250b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjeWJlcnNlY3VyaXR5JTIwZGlnaXRhbCUyMG5ldHdvcmt8ZW58MXx8fHwxNzc0NzU5MDg3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    }
  ];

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
              Advisory Services
            </div>
            <h1 className="text-5xl lg:text-6xl font-bold text-white mb-6">
              Expert Advisory for
              <span className="text-orange-500"> Digital Risk Excellence</span>
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              Strategic consulting services to help organizations navigate digital risks, achieve regulatory compliance, and build resilient cybersecurity frameworks.
            </p>
            <button className="px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white rounded-lg transition-colors inline-flex items-center gap-2">
              Schedule Consultation
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-black mb-6">Transforming Digital Risk Management</h2>
              <p className="text-lg text-gray-600 mb-6">
                Our advisory services combine deep technical expertise with strategic business insight to help organizations build comprehensive digital risk management programs.
              </p>
              <p className="text-lg text-gray-600 mb-8">
                We work with C-suite executives, risk managers, and technical teams to create tailored solutions that align with your business objectives while meeting regulatory requirements.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-orange-500 flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold text-black">Proven Methodology</div>
                    <div className="text-gray-600">Industry-tested frameworks and best practices</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-orange-500 flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold text-black">Expert Team</div>
                    <div className="text-gray-600">Certified professionals with decades of experience</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-orange-500 flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold text-black">Measurable Results</div>
                    <div className="text-gray-600">Clear outcomes and ROI tracking</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden">
                <ImageWithFallback 
                  src="https://images.unsplash.com/photo-1758518729908-d4220a678d81?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGNvbnN1bHRpbmclMjB0ZWFtfGVufDF8fHx8MTc3NDgwMDYxNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Business Consulting"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-black mb-4">Our Advisory Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive consulting across all aspects of digital risk management
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="p-8 bg-white border-2 border-gray-200 hover:border-orange-500 rounded-2xl transition-all hover:shadow-xl group">
                <div className="w-16 h-16 bg-orange-500 text-white rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-black mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <div className="space-y-2">
                  {service.outcomes.map((outcome, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                      <div className="w-1.5 h-1.5 bg-orange-500 rounded-full"></div>
                      {outcome}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Framework Alignment */}
      <section className="py-20 bg-black text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Framework Alignment</h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Our advisory services align with globally recognized standards and frameworks
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {frameworks.map((framework, index) => (
              <div key={index} className="p-6 bg-white/5 border border-white/10 rounded-xl text-center hover:bg-white/10 transition-colors">
                <Award className="w-8 h-8 text-orange-500 mx-auto mb-3" />
                <div className="font-semibold">{framework}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-black mb-4">Our Process</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A structured approach to deliver measurable outcomes
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((item, index) => (
              <div key={index} className="relative">
                <div className="text-6xl font-bold text-orange-500/20 mb-4">{item.step}</div>
                <h3 className="text-xl font-bold text-black mb-3">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
                {index < process.length - 1 && (
                  <div className="hidden lg:block absolute top-12 -right-4 w-8 h-0.5 bg-orange-500/30"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-black mb-4">Success Stories</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Real results from real clients across diverse industries
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {caseStudies.map((study, index) => (
              <div key={index} className="bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-xl transition-shadow">
                <div className="aspect-video overflow-hidden">
                  <ImageWithFallback 
                    src={study.image}
                    alt={study.industry}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <div className="inline-block px-3 py-1 bg-orange-500/10 text-orange-500 text-sm rounded-full mb-4">
                    {study.industry}
                  </div>
                  <h3 className="font-bold text-black mb-3">Challenge</h3>
                  <p className="text-gray-600 mb-4 text-sm">{study.challenge}</p>
                  <h3 className="font-bold text-black mb-3">Result</h3>
                  <p className="text-gray-600 text-sm">{study.result}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-orange-500 to-orange-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6">Ready to Elevate Your Risk Management?</h2>
            <p className="text-xl mb-8 opacity-90">
              Schedule a consultation with our experts to discuss your digital risk challenges and discover tailored solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-4 bg-white text-orange-500 hover:bg-gray-100 rounded-lg transition-colors inline-flex items-center justify-center gap-2">
                Book Consultation
                <ArrowRight className="w-5 h-5" />
              </button>
              <button className="px-8 py-4 bg-black/20 hover:bg-black/30 text-white border border-white/30 rounded-lg transition-colors">
                Download Services Brochure
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
