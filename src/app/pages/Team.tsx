import { Linkedin, Mail, Award, BookOpen } from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export default function Team() {
  const teamMembers = [
    {
      name: "Dr. Sarah Mitchell",
      role: "Chief Executive Officer & Lead Advisor",
      bio: "20+ years in digital risk management and regulatory compliance. Former CISO at Fortune 500 companies.",
      specialties: ["Risk Strategy", "NIST Framework", "ISO 27001"],
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMGJ1c2luZXNzfGVufDF8fHx8MTc3NDY5MDA5M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      certifications: ["CISSP", "CISM", "CRISC"]
    },
    {
      name: "Michael Chen",
      role: "Director of Advisory Services",
      bio: "Expert in cybersecurity architecture and enterprise risk frameworks. Led transformations for global organizations.",
      specialties: ["Cyber Resilience", "Zero Trust", "Cloud Security"],
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtYW4lMjBidXNpbmVzc3xlbnwxfHx8fDE3NzQ2OTAxMTJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      certifications: ["CISSP", "CCSP", "CEH"]
    },
    {
      name: "Emily Rodriguez",
      role: "Head of Academy & Training",
      bio: "Passionate educator with 15 years creating impactful learning programs. Trained 5,000+ professionals worldwide.",
      specialties: ["Program Design", "Compliance Training", "GDPR"],
      image: "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMGJ1c2luZXNzJTIwc21pbGV8ZW58MXx8fHwxNzc0Njg5MDcxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      certifications: ["CIPP/E", "CIPM", "PMP"]
    },
    {
      name: "James Anderson",
      role: "Senior Risk Consultant",
      bio: "Specializes in AI risk, third-party risk management, and SOC 2 compliance. Published researcher.",
      specialties: ["AI Governance", "SOC 2", "Vendor Risk"],
      image: "https://images.unsplash.com/photo-1556157382-97eda2d62296?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtYW4lMjBzdWl0fGVufDF8fHx8MTc3NDY4OTEzOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      certifications: ["CRISC", "CGEIT", "CDPSE"]
    },
    {
      name: "Lisa Wang",
      role: "Cloud Security Specialist",
      bio: "Multi-cloud security expert helping organizations secure AWS, Azure, and GCP environments.",
      specialties: ["Cloud Security", "DevSecOps", "Container Security"],
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMGJ1c3luZXNzfGVufDF8fHx8MTc3NDY5MDA5M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      certifications: ["CCSP", "AWS Security", "Azure Security"]
    },
    {
      name: "David Kumar",
      role: "Compliance & Privacy Lead",
      bio: "Data privacy expert with deep knowledge of global regulations including GDPR, CCPA, and emerging laws.",
      specialties: ["Privacy Law", "Data Protection", "Incident Response"],
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtYW4lMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzQ2OTAxNjJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      certifications: ["CIPP/E", "CIPT", "FIP"]
    },
    {
      name: "Rachel Green",
      role: "Incident Response Instructor",
      bio: "Former incident response team leader. Expert in crisis management and business continuity planning.",
      specialties: ["IR Planning", "Forensics", "Crisis Management"],
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc3NDY5MDE4NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      certifications: ["GCIH", "GCFA", "GREM"]
    },
    {
      name: "Alex Thompson",
      role: "Penetration Testing Lead",
      bio: "Ethical hacker and security researcher with expertise in offensive security and vulnerability assessment.",
      specialties: ["Pentesting", "Red Teaming", "Security Research"],
      image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtYW4lMjBjYXN1YWx8ZW58MXx8fHwxNzc0Njg5MTkwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      certifications: ["OSCP", "OSCE", "CEH"]
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-32 pb-12 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <div className="inline-block px-4 py-2 bg-orange-500/20 border border-orange-500 rounded-full text-orange-500 text-sm mb-6">
              Our Expert Team
            </div>
            <h1 className="text-5xl lg:text-6xl font-bold text-white mb-6">
              Meet the <span className="text-orange-500">Experts</span>
            </h1>
            <p className="text-xl text-gray-300">
              Industry-leading professionals with decades of combined experience in digital risk management, cybersecurity, and compliance.
            </p>
          </div>
        </div>
      </section>

      {/* Team Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <div
                key={index}
                className="bg-white border-2 border-gray-200 rounded-2xl overflow-hidden hover:shadow-xl transition-all hover:border-orange-500 group"
              >
                <div className="aspect-square overflow-hidden bg-gray-100">
                  <ImageWithFallback 
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-black mb-1">{member.name}</h3>
                  <div className="text-sm text-orange-500 font-semibold mb-3">{member.role}</div>
                  <p className="text-sm text-gray-600 mb-4">{member.bio}</p>
                  
                  <div className="mb-4">
                    <div className="text-xs font-semibold text-black mb-2">Specialties:</div>
                    <div className="flex flex-wrap gap-1">
                      {member.specialties.map((specialty, idx) => (
                        <span key={idx} className="px-2 py-1 bg-gray-100 text-xs text-gray-700 rounded">
                          {specialty}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mb-4">
                    <div className="text-xs font-semibold text-black mb-2">Certifications:</div>
                    <div className="flex flex-wrap gap-1">
                      {member.certifications.map((cert, idx) => (
                        <span key={idx} className="px-2 py-1 bg-orange-500/10 text-orange-500 text-xs rounded">
                          {cert}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button className="flex-1 px-3 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-lg transition-colors text-sm inline-flex items-center justify-center gap-2">
                      <Mail className="w-4 h-4" />
                      Contact
                    </button>
                    <button className="px-3 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors">
                      <Linkedin className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Stats */}
      <section className="py-16 bg-gradient-to-br from-orange-500 to-orange-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="w-16 h-16 mx-auto mb-4 bg-white/20 rounded-xl flex items-center justify-center">
                <Award className="w-8 h-8" />
              </div>
              <div className="text-4xl font-bold mb-2">150+</div>
              <div className="text-white/90">Combined Certifications</div>
            </div>
            <div>
              <div className="w-16 h-16 mx-auto mb-4 bg-white/20 rounded-xl flex items-center justify-center">
                <BookOpen className="w-8 h-8" />
              </div>
              <div className="text-4xl font-bold mb-2">250+</div>
              <div className="text-white/90">Years Combined Experience</div>
            </div>
            <div>
              <div className="w-16 h-16 mx-auto mb-4 bg-white/20 rounded-xl flex items-center justify-center">
                <Award className="w-8 h-8" />
              </div>
              <div className="text-4xl font-bold mb-2">5,000+</div>
              <div className="text-white/90">Professionals Trained</div>
            </div>
            <div>
              <div className="w-16 h-16 mx-auto mb-4 bg-white/20 rounded-xl flex items-center justify-center">
                <BookOpen className="w-8 h-8" />
              </div>
              <div className="text-4xl font-bold mb-2">50+</div>
              <div className="text-white/90">Published Articles</div>
            </div>
          </div>
        </div>
      </section>

      {/* Join the Team CTA */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-black mb-4">Join Our Team</h2>
          <p className="text-xl text-gray-600 mb-8">
            We're always looking for talented professionals to join our mission. If you're passionate about digital risk and education, we'd love to hear from you.
          </p>
          <button className="px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white rounded-lg transition-colors inline-flex items-center gap-2">
            <Mail className="w-5 h-5" />
            View Open Positions
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
}
