import { Calendar, User, ArrowRight, Clock, Tag } from "lucide-react";
import { Link } from "react-router";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Newsletter from "../components/Newsletter";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export default function Blog() {
  const featuredPost = {
    title: "The Future of AI Risk Management: Navigating the EU AI Act",
    excerpt: "As artificial intelligence continues to reshape industries, understanding and managing AI-related risks has become paramount. The EU AI Act introduces new regulatory requirements that organizations must prepare for.",
    author: "Dr. Sarah Mitchell",
    date: "March 25, 2026",
    readTime: "8 min read",
    category: "AI Risk",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwYW5hbHl0aWNzJTIwZGFzaGJvYXJkfGVufDF8fHx8MTc3NDc1NTAyOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  };

  const posts = [
    {
      title: "Zero Trust Architecture: Implementation Best Practices",
      excerpt: "Learn how to implement a comprehensive Zero Trust security model that protects against modern cyber threats.",
      author: "James Anderson",
      date: "March 22, 2026",
      readTime: "6 min read",
      category: "Cybersecurity",
      image: "https://images.unsplash.com/photo-1768224656445-33d078c250b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjeWJlcnNlY3VyaXR5JTIwZGlnaXRhbCUyMG5ldHdvcmt8ZW58MXx8fHwxNzc0NzU5MDg3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      title: "GDPR Compliance in 2026: What's Changed and What Matters",
      excerpt: "An updated guide to GDPR compliance requirements and recent enforcement trends that impact your organization.",
      author: "Emily Chen",
      date: "March 20, 2026",
      readTime: "5 min read",
      category: "Compliance",
      image: "https://images.unsplash.com/photo-1764712097764-94caf81dd1b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyaXNrJTIwbWFuYWdlbWVudCUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzc0ODAwNjE0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      title: "Building Cyber Resilience: Beyond Traditional Security",
      excerpt: "Discover how organizations are shifting from prevention-only strategies to comprehensive resilience frameworks.",
      author: "Michael Torres",
      date: "March 18, 2026",
      readTime: "7 min read",
      category: "Risk Management",
      image: "https://images.unsplash.com/photo-1758518729908-d4220a678d81?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGNvbnN1bHRpbmclMjB0ZWFtfGVufDF8fHx8MTc3NDgwMDYxNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      title: "Cloud Security: Multi-Cloud Risk Assessment Strategies",
      excerpt: "Effective approaches to managing security risks across multiple cloud platforms and hybrid environments.",
      author: "Lisa Wang",
      date: "March 15, 2026",
      readTime: "6 min read",
      category: "Cloud Security",
      image: "https://images.unsplash.com/photo-1645027718562-54414cd86f5d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibG9nJTIwd3JpdGluZyUyMGxhcHRvcHxlbnwxfHx8fDE3NzQ4MDg2OTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      title: "Third-Party Risk Management: A Practical Framework",
      excerpt: "How to assess, monitor, and mitigate risks from vendors, suppliers, and other external partners.",
      author: "David Kumar",
      date: "March 12, 2026",
      readTime: "5 min read",
      category: "Risk Management",
      image: "https://images.unsplash.com/photo-1758691736067-b309ee3ef7b9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB0cmFpbmluZyUyMGNsYXNzcm9vbXxlbnwxfHx8fDE3NzQ3ODE3Mjh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      title: "Incident Response Planning: Lessons from Recent Breaches",
      excerpt: "Key takeaways from major security incidents and how to strengthen your incident response capabilities.",
      author: "Rachel Green",
      date: "March 10, 2026",
      readTime: "8 min read",
      category: "Cybersecurity",
      image: "https://images.unsplash.com/photo-1768224656445-33d078c250b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjeWJlcnNlY3VyaXR5JTIwZGlnaXRhbCUyMG5ldHdvcmt8ZW58MXx8fHwxNzc0NzU5MDg3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    }
  ];

  const categories = [
    "All Articles",
    "AI Risk",
    "Cybersecurity",
    "Compliance",
    "Risk Management",
    "Cloud Security"
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-32 pb-12 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <div className="inline-block px-4 py-2 bg-orange-500/20 border border-orange-500 rounded-full text-orange-500 text-sm mb-6">
              Insights & Resources
            </div>
            <h1 className="text-5xl lg:text-6xl font-bold text-white mb-6">
              Digital Risk <span className="text-orange-500">Insights</span>
            </h1>
            <p className="text-xl text-gray-300">
              Expert analysis, industry trends, and practical guidance on digital risk management, cybersecurity, and regulatory compliance.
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
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border-2 border-gray-200 rounded-2xl overflow-hidden hover:shadow-xl transition-shadow">
            <div className="grid lg:grid-cols-2 gap-0">
              <div className="aspect-video lg:aspect-auto overflow-hidden">
                <ImageWithFallback 
                  src={featuredPost.image}
                  alt={featuredPost.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-8 lg:p-12 flex flex-col justify-center">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-orange-500 text-white text-sm rounded-full w-fit mb-4">
                  <Tag className="w-3 h-3" />
                  {featuredPost.category}
                </div>
                <h2 className="text-3xl font-bold text-black mb-4">{featuredPost.title}</h2>
                <p className="text-gray-600 mb-6">{featuredPost.excerpt}</p>
                <div className="flex items-center gap-6 text-sm text-gray-500 mb-6">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4" />
                    {featuredPost.author}
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    {featuredPost.date}
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    {featuredPost.readTime}
                  </div>
                </div>
                <button className="px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-lg transition-colors inline-flex items-center gap-2 w-fit">
                  Read Full Article
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* All Posts */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-black mb-12">Latest Articles</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post, index) => (
              <article
                key={index}
                className="bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-xl transition-shadow group"
              >
                <div className="aspect-video overflow-hidden">
                  <ImageWithFallback 
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-orange-500/10 text-orange-500 text-sm rounded-full mb-3">
                    <Tag className="w-3 h-3" />
                    {post.category}
                  </div>
                  <h3 className="text-xl font-bold text-black mb-3 line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 mb-4 line-clamp-2">{post.excerpt}</p>
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {post.date}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {post.readTime}
                    </div>
                  </div>
                  <button className="text-orange-500 hover:text-orange-600 font-semibold inline-flex items-center gap-2 group-hover:gap-3 transition-all">
                    Read More
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Newsletter />
        </div>
      </section>

      <Footer />
    </div>
  );
}
