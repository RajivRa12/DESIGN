import { Download, FileText, BookOpen, Video, TrendingUp, Shield, Lock } from "lucide-react";
import { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Newsletter from "../components/Newsletter";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export default function Resources() {
  const [downloadSuccess, setDownloadSuccess] = useState<string | null>(null);

  const handleDownload = (title: string) => {
    setDownloadSuccess(title);
    setTimeout(() => setDownloadSuccess(null), 3000);
  };

  const resources = [
    {
      title: "Complete GDPR Compliance Guide 2026",
      type: "Whitepaper",
      description: "Comprehensive 45-page guide covering all aspects of GDPR compliance, including recent updates and enforcement trends.",
      pages: "45 pages",
      format: "PDF",
      icon: <FileText className="w-6 h-6" />,
      image: "https://images.unsplash.com/photo-1518893560155-b89cac6db0c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2N1bWVudCUyMHJlc291cmNlcyUyMHdoaXRlcGFwZXJ8ZW58MXx8fHwxNzc0ODg2MDIyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      featured: true
    },
    {
      title: "Zero Trust Architecture Implementation",
      type: "eBook",
      description: "Step-by-step implementation guide for Zero Trust security models with real-world case studies.",
      pages: "62 pages",
      format: "PDF",
      icon: <BookOpen className="w-6 h-6" />,
      image: "https://images.unsplash.com/photo-1768224656445-33d078c250b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjeWJlcnNlY3VyaXR5JTIwZGlnaXRhbCUyMG5ldHdvcmt8ZW58MXx8fHwxNzc0NzU5MDg3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      featured: false
    },
    {
      title: "AI Risk Management Framework",
      type: "Template",
      description: "Ready-to-use framework template for assessing and managing AI-related risks in your organization.",
      pages: "28 pages",
      format: "DOCX",
      icon: <TrendingUp className="w-6 h-6" />,
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwYW5hbHl0aWNzJTIwZGFzaGJvYXJkfGVufDF8fHx8MTc3NDc1NTAyOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      featured: false
    },
    {
      title: "Cloud Security Best Practices",
      type: "Checklist",
      description: "Essential security checklist for AWS, Azure, and GCP multi-cloud environments.",
      pages: "15 pages",
      format: "PDF",
      icon: <Shield className="w-6 h-6" />,
      image: "https://images.unsplash.com/photo-1758518729908-d4220a678d81?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGNvbnN1bHRpbmclMjB0ZWFtfGVufDF8fHx8MTc3NDgwMDYxNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      featured: false
    },
    {
      title: "SOC 2 Compliance Roadmap",
      type: "Guide",
      description: "12-month roadmap for achieving SOC 2 Type II certification with detailed milestones.",
      pages: "38 pages",
      format: "PDF",
      icon: <FileText className="w-6 h-6" />,
      image: "https://images.unsplash.com/photo-1578016981482-d4dd3db297b1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhc3Nlc3NtZW50JTIwY2hlY2tsaXN0JTIwYXVkaXR8ZW58MXx8fHwxNzc0ODg2MDIyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      featured: false
    },
    {
      title: "Incident Response Playbook",
      type: "Template",
      description: "Customizable incident response procedures and communication templates for security breaches.",
      pages: "52 pages",
      format: "DOCX",
      icon: <Lock className="w-6 h-6" />,
      image: "https://images.unsplash.com/photo-1764712097764-94caf81dd1b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyaXNrJTIwbWFuYWdlbWVudCUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzc0ODAwNjE0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      featured: false
    },
    {
      title: "Third-Party Risk Assessment Template",
      type: "Spreadsheet",
      description: "Excel template for evaluating vendor and supplier security risks with automated scoring.",
      pages: "Multiple sheets",
      format: "XLSX",
      icon: <FileText className="w-6 h-6" />,
      image: "https://images.unsplash.com/photo-1758691736067-b309ee3ef7b9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB0cmFpbmluZyUyMGNsYXNzcm9vbXxlbnwxfHx8fDE3NzQ3ODE3Mjh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      featured: false
    },
    {
      title: "Data Privacy Impact Assessment Guide",
      type: "Whitepaper",
      description: "Complete guide to conducting DPIAs under GDPR and other privacy regulations.",
      pages: "34 pages",
      format: "PDF",
      icon: <BookOpen className="w-6 h-6" />,
      image: "https://images.unsplash.com/photo-1518893560155-b89cac6db0c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2N1bWVudCUyMHJlc291cmNlcyUyMHdoaXRlcGFwZXJ8ZW58MXx8fHwxNzc0ODg2MDIyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      featured: false
    },
    {
      title: "Cybersecurity Metrics Dashboard",
      type: "Template",
      description: "Power BI template for tracking and visualizing key security metrics and KPIs.",
      pages: "Interactive",
      format: "PBIX",
      icon: <TrendingUp className="w-6 h-6" />,
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwYW5hbHl0aWNzJTIwZGFzaGJvYXJkfGVufDF8fHx8MTc3NDc1NTAyOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      featured: false
    }
  ];

  const categories = [
    { name: "All Resources", count: resources.length },
    { name: "Whitepapers", count: 3 },
    { name: "eBooks", count: 2 },
    { name: "Templates", count: 4 },
    { name: "Checklists", count: 1 }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-32 pb-12 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <div className="inline-block px-4 py-2 bg-orange-500/20 border border-orange-500 rounded-full text-orange-500 text-sm mb-6">
              Free Resources
            </div>
            <h1 className="text-5xl lg:text-6xl font-bold text-white mb-6">
              Download <span className="text-orange-500">Free Resources</span>
            </h1>
            <p className="text-xl text-gray-300">
              Access our library of free guides, templates, whitepapers, and tools to enhance your digital risk management capabilities.
            </p>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-8 bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-3 overflow-x-auto pb-2">
            {categories.map((category, index) => (
              <button
                key={index}
                className={`px-4 py-2 rounded-full whitespace-nowrap transition-colors ${
                  index === 0
                    ? "bg-orange-500 text-white"
                    : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-200"
                }`}
              >
                {category.name} ({category.count})
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Success Message */}
      {downloadSuccess && (
        <div className="fixed top-24 right-6 bg-green-500 text-white px-6 py-4 rounded-lg shadow-xl z-50 animate-slide-in">
          <div className="flex items-center gap-3">
            <Download className="w-5 h-5" />
            <div>
              <div className="font-semibold">Download Started!</div>
              <div className="text-sm text-white/90">{downloadSuccess}</div>
            </div>
          </div>
        </div>
      )}

      {/* Featured Resource */}
      {resources[0].featured && (
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl overflow-hidden">
              <div className="grid lg:grid-cols-2 gap-0">
                <div className="aspect-video lg:aspect-auto overflow-hidden">
                  <ImageWithFallback 
                    src={resources[0].image}
                    alt={resources[0].title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-8 lg:p-12 flex flex-col justify-center text-white">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/20 border border-white/30 rounded-full text-sm w-fit mb-4">
                    Featured Resource
                  </div>
                  <h2 className="text-3xl font-bold mb-4">{resources[0].title}</h2>
                  <p className="text-white/90 mb-6">{resources[0].description}</p>
                  <div className="flex items-center gap-6 text-sm mb-8">
                    <div className="flex items-center gap-2">
                      <FileText className="w-4 h-4" />
                      {resources[0].pages}
                    </div>
                    <div className="flex items-center gap-2">
                      <Download className="w-4 h-4" />
                      {resources[0].format}
                    </div>
                    <div className="px-3 py-1 bg-white/20 rounded-full">
                      {resources[0].type}
                    </div>
                  </div>
                  <button
                    onClick={() => handleDownload(resources[0].title)}
                    className="px-8 py-4 bg-white text-orange-500 hover:bg-gray-100 rounded-lg transition-colors inline-flex items-center justify-center gap-2 w-fit"
                  >
                    <Download className="w-5 h-5" />
                    Download Now - Free
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* All Resources */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-black mb-12">All Resources</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {resources.slice(1).map((resource, index) => (
              <div
                key={index}
                className="bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-xl transition-shadow group"
              >
                <div className="aspect-video overflow-hidden">
                  <ImageWithFallback 
                    src={resource.image}
                    alt={resource.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-10 h-10 bg-orange-500/10 text-orange-500 rounded-lg flex items-center justify-center">
                      {resource.icon}
                    </div>
                    <span className="px-3 py-1 bg-orange-500/10 text-orange-500 text-xs rounded-full">
                      {resource.type}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-black mb-3 line-clamp-2">
                    {resource.title}
                  </h3>
                  <p className="text-gray-600 mb-4 text-sm line-clamp-2">{resource.description}</p>
                  <div className="flex items-center gap-4 text-sm text-gray-600 mb-4 pb-4 border-b border-gray-200">
                    <div className="flex items-center gap-1">
                      <FileText className="w-3 h-3" />
                      {resource.pages}
                    </div>
                    <div className="flex items-center gap-1">
                      <Download className="w-3 h-3" />
                      {resource.format}
                    </div>
                  </div>
                  <button
                    onClick={() => handleDownload(resource.title)}
                    className="w-full px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-lg transition-colors inline-flex items-center justify-center gap-2"
                  >
                    <Download className="w-4 h-4" />
                    Download Free
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-black mb-4">Get New Resources First</h2>
            <p className="text-xl text-gray-600">
              Subscribe to receive new guides and templates as soon as they're published
            </p>
          </div>
          <Newsletter />
        </div>
      </section>

      <Footer />
    </div>
  );
}
