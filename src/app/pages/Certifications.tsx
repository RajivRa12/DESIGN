import { Award, CheckCircle, Download, Share2, ExternalLink } from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export default function Certifications() {
  const certifications = [
    {
      name: "Certified Digital Risk Professional (CDRP)",
      issuer: "Digital Risk Academy",
      description: "Comprehensive certification covering all aspects of digital risk management, frameworks, and compliance.",
      skills: ["Risk Assessment", "Framework Alignment", "Compliance Management"],
      image: "https://images.unsplash.com/photo-1762329388386-22bf162a9368?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwY2VydGlmaWNhdGVzJTIwYWNoaWV2ZW1lbnR8ZW58MXx8fHwxNzc0ODg2MDIxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      name: "Cyber Risk Management Specialist (CRMS)",
      issuer: "Digital Risk Academy",
      description: "Advanced certification focusing on cybersecurity risk assessment, threat modeling, and incident response.",
      skills: ["Threat Analysis", "Risk Mitigation", "Incident Response"],
      image: "https://images.unsplash.com/photo-1768224656445-33d078c250b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjeWJlcnNlY3VyaXR5JTIwZGlnaXRhbCUyMG5ldHdvcmt8ZW58MXx8fHwxNzc0NzU5MDg3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      name: "AI Risk & Governance Expert (AIRGE)",
      issuer: "Digital Risk Academy",
      description: "Specialized certification for managing risks associated with artificial intelligence and machine learning systems.",
      skills: ["AI Governance", "Algorithmic Risk", "Ethics & Compliance"],
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwYW5hbHl0aWNzJTIwZGFzaGJvYXJkfGVufDF8fHx8MTc3NDc1NTAyOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      name: "GDPR Compliance Practitioner (GCP)",
      issuer: "Digital Risk Academy",
      description: "Certification demonstrating expertise in GDPR requirements, data protection, and privacy management.",
      skills: ["GDPR Framework", "Data Privacy", "DPO Functions"],
      image: "https://images.unsplash.com/photo-1764712097764-94caf81dd1b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyaXNrJTIwbWFuYWdlbWVudCUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzc0ODAwNjE0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      name: "Cloud Security Architect (CSA)",
      issuer: "Digital Risk Academy",
      description: "Certification for professionals designing and implementing secure cloud infrastructure across multiple platforms.",
      skills: ["Multi-Cloud Security", "Zero Trust", "Cloud Compliance"],
      image: "https://images.unsplash.com/photo-1758518729908-d4220a678d81?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGNvbnN1bHRpbmclMjB0ZWFtfGVufDF8fHx8MTc3NDgwMDYxNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      name: "Third-Party Risk Manager (TPRM)",
      issuer: "Digital Risk Academy",
      description: "Certification focused on vendor risk assessment, supply chain security, and third-party governance.",
      skills: ["Vendor Assessment", "Contract Management", "Due Diligence"],
      image: "https://images.unsplash.com/photo-1758691736067-b309ee3ef7b9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB0cmFpbmluZyUyMGNsYXNzcm9vbXxlbnwxfHx8fDE3NzQ3ODE3Mjh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    }
  ];

  const benefits = [
    {
      icon: <Award className="w-6 h-6" />,
      title: "Industry Recognition",
      description: "Certifications valued by top employers and recognized globally"
    },
    {
      icon: <CheckCircle className="w-6 h-6" />,
      title: "Verified Credentials",
      description: "Digital badges that can be verified on LinkedIn and other platforms"
    },
    {
      icon: <Share2 className="w-6 h-6" />,
      title: "Shareable Achievements",
      description: "Share your accomplishments with employers and on social media"
    },
    {
      icon: <Download className="w-6 h-6" />,
      title: "Downloadable Certificates",
      description: "High-quality PDF certificates for your portfolio"
    }
  ];

  const verifiedHolders = [
    { name: "Sarah Johnson", role: "CISO", company: "TechCorp", cert: "CDRP" },
    { name: "Michael Chen", role: "Security Director", company: "FinanceHub", cert: "CRMS" },
    { name: "Emily Rodriguez", role: "Compliance Manager", company: "DataSecure", cert: "GCP" },
    { name: "James Anderson", role: "Risk Consultant", company: "SecureBank", cert: "CDRP" },
    { name: "Lisa Wang", role: "Cloud Architect", company: "CloudSafe", cert: "CSA" },
    { name: "David Kumar", role: "Privacy Officer", company: "HealthGuard", cert: "GCP" }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-32 pb-12 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <div className="inline-block px-4 py-2 bg-orange-500/20 border border-orange-500 rounded-full text-orange-500 text-sm mb-6">
              Professional Certifications
            </div>
            <h1 className="text-5xl lg:text-6xl font-bold text-white mb-6">
              Earn <span className="text-orange-500">Industry-Recognized</span> Certifications
            </h1>
            <p className="text-xl text-gray-300">
              Validate your expertise with globally recognized certifications that advance your career and demonstrate mastery in digital risk management.
            </p>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-black mb-4">Certification Benefits</h2>
            <p className="text-xl text-gray-600">
              Why our certifications matter in your career
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-white p-6 rounded-xl border border-gray-200">
                <div className="w-12 h-12 bg-orange-500 text-white rounded-lg flex items-center justify-center mb-4">
                  {benefit.icon}
                </div>
                <h3 className="font-bold text-black mb-2">{benefit.title}</h3>
                <p className="text-sm text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-black mb-4">Available Certifications</h2>
            <p className="text-xl text-gray-600">
              Choose the certification path that aligns with your career goals
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="bg-white border-2 border-gray-200 rounded-2xl overflow-hidden hover:shadow-xl transition-all hover:border-orange-500 group"
              >
                <div className="aspect-video overflow-hidden bg-gray-100">
                  <ImageWithFallback 
                    src={cert.image}
                    alt={cert.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 text-white rounded-xl flex items-center justify-center mb-4">
                    <Award className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-black mb-2">{cert.name}</h3>
                  <div className="text-sm text-orange-500 font-semibold mb-3">Issued by {cert.issuer}</div>
                  <p className="text-sm text-gray-600 mb-4">{cert.description}</p>
                  <div className="mb-6">
                    <div className="text-xs font-semibold text-black mb-2">Key Skills:</div>
                    <div className="flex flex-wrap gap-2">
                      {cert.skills.map((skill, idx) => (
                        <span key={idx} className="px-2 py-1 bg-gray-100 text-xs text-gray-700 rounded">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                  <button className="w-full px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-lg transition-colors">
                    View Program Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Verification Section */}
      <section className="py-16 bg-gradient-to-br from-orange-500 to-orange-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-4">Verify Certifications</h2>
              <p className="text-white/90 mb-6">
                All our certifications come with unique verification codes. Employers can instantly verify credentials through our online portal.
              </p>
              <div className="bg-white/20 border border-white/30 rounded-xl p-6 mb-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                    <CheckCircle className="w-6 h-6" />
                  </div>
                  <div className="text-lg font-semibold">Blockchain-Verified</div>
                </div>
                <p className="text-white/80 text-sm">
                  Each certificate is recorded on the blockchain for permanent, tamper-proof verification.
                </p>
              </div>
              <button className="px-8 py-4 bg-white text-orange-500 hover:bg-gray-100 rounded-lg transition-colors inline-flex items-center gap-2">
                <ExternalLink className="w-5 h-5" />
                Verify a Certificate
              </button>
            </div>
            <div className="bg-white/10 border border-white/20 rounded-2xl p-6">
              <div className="text-lg font-semibold mb-4">Recent Certified Professionals</div>
              <div className="space-y-3">
                {verifiedHolders.map((holder, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-white/10 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                        <Award className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="font-semibold text-sm">{holder.name}</div>
                        <div className="text-xs text-white/70">{holder.role} at {holder.company}</div>
                      </div>
                    </div>
                    <div className="px-2 py-1 bg-white/20 rounded text-xs">
                      {holder.cert}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-black text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Get Certified?</h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Start your journey towards professional certification and take your career to the next level.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white rounded-lg transition-colors">
              Browse Programs
            </button>
            <button className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-lg transition-colors">
              Download Certification Guide
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
