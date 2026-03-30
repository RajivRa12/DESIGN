import { Link } from "react-router";
import {
  ArrowRight,
  Award,
  Compass,
  GraduationCap,
  Shield,
  Sparkles,
  Star,
  TrendingUp,
  Users,
} from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Newsletter from "../components/Newsletter";
import FAQ from "../components/FAQ";
import Partners from "../components/Partners";
import VideoTestimonials from "../components/VideoTestimonials";
import LiveChat from "../components/LiveChat";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export default function Home() {
  const serviceCards = [
    {
      icon: <Shield className="h-7 w-7" />,
      title: "Risk Advisory",
      body: "Board-ready risk strategy, control design, and governance for high-stakes environments.",
      link: "/advisory",
    },
    {
      icon: <GraduationCap className="h-7 w-7" />,
      title: "Executive Academy",
      body: "Certification tracks for digital risk, compliance leadership, and modern resilience programs.",
      link: "/academy",
    },
    {
      icon: <Compass className="h-7 w-7" />,
      title: "Framework Mapping",
      body: "Translate ISO, NIST, GDPR, and sector controls into one practical operating model.",
      link: "/certifications",
    },
    {
      icon: <TrendingUp className="h-7 w-7" />,
      title: "Transformation Sprints",
      body: "Rapid, measurable improvements to policy, process, and incident readiness within weeks.",
      link: "/risk-assessment",
    },
  ];

  const featuredPrograms = [
    {
      title: "Cyber Risk Professional",
      subtitle: "Governance, threat intelligence, and stakeholder reporting.",
      duration: "12 Weeks",
      level: "Intermediate",
      image:
        "https://images.unsplash.com/photo-1768224656445-33d078c250b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjeWJlcnNlY3VyaXR5JTIwZGlnaXRhbCUyMG5ldHdvcmt8ZW58MXx8fHwxNzc0NzU5MDg3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      title: "AI Risk Leadership",
      subtitle: "Model oversight, control evidence, and regulatory guardrails.",
      duration: "8 Weeks",
      level: "Advanced",
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwYW5hbHl0aWNzJTIwZGFzaGJvYXJkfGVufDF8fHx8MTc3NDc1NTAyOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      title: "Regulatory Systems Design",
      subtitle: "Design durable compliance architecture that scales globally.",
      duration: "10 Weeks",
      level: "Beginner",
      image:
        "https://images.unsplash.com/photo-1764712097764-94caf81dd1b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyaXNrJTIwbWFuYWdlbWVudCUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzc0ODAwNjE0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
  ];

  const stats = [
    { icon: <Users className="h-7 w-7" />, value: "5,000+", label: "Professionals Trained" },
    { icon: <Award className="h-7 w-7" />, value: "250+", label: "Organizations Served" },
    { icon: <Star className="h-7 w-7" />, value: "98%", label: "Satisfaction Score" },
  ];

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#f6f4ef] text-[#151a2a]">
      <Header />

      <section className="relative overflow-hidden pt-44 pb-16 md:pt-48 md:pb-20">
        <div className="absolute -left-24 top-24 h-64 w-64 rounded-full bg-[#123458]/20 blur-3xl" />
        <div className="absolute -right-16 bottom-12 h-72 w-72 rounded-full bg-[#c27f34]/25 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#123458]/20 bg-white/70 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#123458]">
              <Sparkles className="h-4 w-4" />
              Strategic Risk Intelligence
            </div>

            <h1 className="mt-7 text-5xl font-bold leading-[1.05] text-[#123458] lg:text-7xl">
              Build a Risk Function
              <span className="block text-[#c27f34]">That Decision Makers Trust</span>
            </h1>

            <p className="mt-7 max-w-xl text-lg text-[#4b5563]">
              We combine advisory expertise, elite training, and framework-aligned execution to help teams move from reactive controls to confident governance.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Link
                to="/advisory"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#123458] px-7 py-4 text-sm font-semibold text-[#f6f4ef] transition-colors hover:bg-[#0f2d4b]"
              >
                Book Advisory Session
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                to="/academy"
                className="inline-flex items-center justify-center rounded-xl border border-[#123458]/25 bg-white px-7 py-4 text-sm font-semibold text-[#123458] transition-colors hover:bg-[#123458]/10"
              >
                Explore Academy Tracks
              </Link>
            </div>

          </div>

          <div className="relative lg:pl-4">
            <div className="overflow-hidden rounded-3xl border border-white/60 bg-white p-3 shadow-xl shadow-[#123458]/10">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl lg:aspect-[4/5]">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1768224656445-33d078c250b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjeWJlcnNlY3VyaXR5JTIwZGlnaXRhbCUyMG5ldHdvcmt8ZW58MXx8fHwxNzc0NzU5MDg3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Digital risk leadership team"
                  className="h-full w-full object-cover"
                />
                <div className="absolute bottom-4 left-4 rounded-xl bg-[#151a2a]/90 p-4 text-white">
                  <div className="text-xs uppercase tracking-[0.2em] text-[#f0d59f]">New Cohort</div>
                  <div className="mt-1 text-lg font-semibold">Enrollment Opens This Week</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-[#123458]/15 bg-white/90 p-6 shadow-sm">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[#123458] text-[#f6f4ef]">
                  {stat.icon}
                </div>
                <div className="mt-4 text-3xl font-bold text-[#123458]">{stat.value}</div>
                <div className="mt-1 text-sm text-[#647084]">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#c27f34]">What We Deliver</p>
              <h2 className="mt-3 text-4xl font-bold text-[#123458]">One Partner for Advisory and Capability</h2>
            </div>
            <Link to="/contact" className="text-sm font-semibold text-[#123458] hover:text-[#c27f34]">
              Talk to our team
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {serviceCards.map((service) => (
              <Link
                key={service.title}
                to={service.link}
                className="group rounded-2xl border border-[#123458]/15 bg-white p-7 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#123458] text-[#f6f4ef] transition-colors group-hover:bg-[#c27f34]">
                  {service.icon}
                </div>
                <h3 className="mt-5 text-2xl font-bold text-[#123458]">{service.title}</h3>
                <p className="mt-3 text-sm leading-6 text-[#5b6473]">{service.body}</p>
                <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#c27f34]">
                  Learn more
                  <ArrowRight className="h-4 w-4" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#151a2a] py-20 text-[#f6f4ef]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#f0d59f]">Featured Programs</p>
            <h2 className="mt-3 text-4xl font-bold">High-Impact Learning Paths</h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {featuredPrograms.map((program) => (
              <div key={program.title} className="overflow-hidden rounded-2xl border border-white/15 bg-white/5">
                <div className="aspect-video overflow-hidden">
                  <ImageWithFallback src={program.image} alt={program.title} className="h-full w-full object-cover" />
                </div>
                <div className="p-6">
                  <div className="mb-3 flex flex-wrap gap-2 text-xs font-semibold uppercase tracking-[0.12em]">
                    <span className="rounded-full bg-[#f0d59f] px-3 py-1 text-[#2c241a]">{program.duration}</span>
                    <span className="rounded-full border border-white/25 px-3 py-1">{program.level}</span>
                  </div>
                  <h3 className="text-2xl font-bold">{program.title}</h3>
                  <p className="mt-3 text-sm text-[#d4dae6]">{program.subtitle}</p>
                  <button className="mt-5 w-full rounded-xl bg-[#c27f34] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#a86d2e]">
                    Enroll Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <VideoTestimonials />
        </div>
      </section>

      <section className="bg-gradient-to-r from-[#123458] to-[#0f2d4b] py-20 text-white">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold">Your Risk Program Should Be a Competitive Advantage</h2>
          <p className="mx-auto mt-6 max-w-3xl text-lg text-[#d7deeb]">
            Partner with a team that understands regulation, technology, and leadership alignment, then turns those insights into measurable momentum.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#f0d59f] px-8 py-4 text-sm font-semibold text-[#1a202e] transition-colors hover:bg-[#e0c58e]"
            >
              Schedule Discovery
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              to="/resources"
              className="inline-flex items-center justify-center rounded-xl border border-white/30 px-8 py-4 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              Explore Resources
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Newsletter />
        </div>
      </section>

      <section className="bg-white/70 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <h2 className="text-4xl font-bold text-[#123458]">Frequently Asked Questions</h2>
            <p className="mt-4 text-lg text-[#5c6575]">Clear answers on programs, timelines, and partnership approach.</p>
          </div>
          <div className="mx-auto max-w-4xl">
            <FAQ />
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Partners />
        </div>
      </section>

      <Footer />
      <LiveChat />
    </div>
  );
}