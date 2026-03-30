import { Calendar, Clock, MapPin, Users, Video, ArrowRight } from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Newsletter from "../components/Newsletter";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export default function Events() {
  const upcomingEvents = [
    {
      title: "AI Risk Management Summit 2026",
      type: "In-Person Conference",
      date: "April 15-16, 2026",
      time: "9:00 AM - 5:00 PM",
      location: "Tech Conference Center, San Francisco",
      attendees: 500,
      price: "$599",
      description: "Join industry leaders for two days of insights, workshops, and networking focused on AI governance and risk management strategies.",
      image: "https://images.unsplash.com/photo-1762968269894-1d7e1ce8894e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25mZXJlbmNlJTIwZXZlbnQlMjBwcmVzZW50YXRpb258ZW58MXx8fHwxNzc0Nzg4NjQ0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      featured: true
    },
    {
      title: "Zero Trust Architecture Webinar",
      type: "Online Webinar",
      date: "April 5, 2026",
      time: "2:00 PM - 3:30 PM EST",
      location: "Online",
      attendees: 200,
      price: "Free",
      description: "Learn how to implement Zero Trust security models with practical case studies and live Q&A with our experts.",
      image: "https://images.unsplash.com/photo-1762784574791-ded574c44c1f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWJpbmFyJTIwb25saW5lJTIwbWVldGluZ3xlbnwxfHx8fDE3NzQ4MDgyMjF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      featured: false
    },
    {
      title: "GDPR Compliance Workshop",
      type: "Virtual Workshop",
      date: "April 8, 2026",
      time: "10:00 AM - 12:00 PM EST",
      location: "Online",
      attendees: 150,
      price: "$149",
      description: "Interactive workshop covering GDPR requirements, recent updates, and practical implementation strategies.",
      image: "https://images.unsplash.com/photo-1758691736067-b309ee3ef7b9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB0cmFpbmluZyUyMGNsYXNzcm9vbXxlbnwxfHx8fDE3NzQ3ODE3Mjh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      featured: false
    },
    {
      title: "Cyber Resilience Masterclass",
      type: "Online Webinar",
      date: "April 12, 2026",
      time: "1:00 PM - 2:30 PM EST",
      location: "Online",
      attendees: 250,
      price: "Free",
      description: "Discover how to build organizational resilience against cyber threats with frameworks and real-world examples.",
      image: "https://images.unsplash.com/photo-1768224656445-33d078c250b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjeWJlcnNlY3VyaXR5JTIwZGlnaXRhbCUyMG5ldHdvcmt8ZW58MXx8fHwxNzc0NzU5MDg3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      featured: false
    },
    {
      title: "Cloud Security Best Practices",
      type: "Virtual Workshop",
      date: "April 20, 2026",
      time: "11:00 AM - 1:00 PM EST",
      location: "Online",
      attendees: 180,
      price: "$199",
      description: "Hands-on workshop covering multi-cloud security strategies, identity management, and compliance.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwYW5hbHl0aWNzJTIwZGFzaGJvYXJkfGVufDF8fHx8MTc3NDc1NTAyOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      featured: false
    },
    {
      title: "Risk Assessment Fundamentals",
      type: "Online Webinar",
      date: "April 25, 2026",
      time: "3:00 PM - 4:00 PM EST",
      location: "Online",
      attendees: 300,
      price: "Free",
      description: "Introduction to risk assessment methodologies and frameworks for beginners and professionals.",
      image: "https://images.unsplash.com/photo-1764712097764-94caf81dd1b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyaXNrJTIwbWFuYWdlbWVudCUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzc0ODAwNjE0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      featured: false
    }
  ];

  const pastEvents = [
    {
      title: "Digital Risk Leadership Forum 2026",
      date: "March 10, 2026",
      attendees: 450,
      recording: true
    },
    {
      title: "SOC 2 Compliance Deep Dive",
      date: "March 5, 2026",
      attendees: 220,
      recording: true
    },
    {
      title: "Incident Response Planning Workshop",
      date: "February 28, 2026",
      attendees: 180,
      recording: true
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
              Events & Webinars
            </div>
            <h1 className="text-5xl lg:text-6xl font-bold text-white mb-6">
              Join Our <span className="text-orange-500">Live Events</span>
            </h1>
            <p className="text-xl text-gray-300">
              Connect with industry experts, expand your network, and stay ahead of emerging digital risk trends through our webinars, workshops, and conferences.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Event */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl overflow-hidden">
            <div className="grid lg:grid-cols-2 gap-0">
              <div className="aspect-video lg:aspect-auto overflow-hidden">
                <ImageWithFallback 
                  src={upcomingEvents[0].image}
                  alt={upcomingEvents[0].title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-8 lg:p-12 flex flex-col justify-center text-white">
                <div className="inline-block px-3 py-1 bg-white/20 border border-white/30 rounded-full text-sm w-fit mb-4">
                  Featured Event
                </div>
                <h2 className="text-3xl font-bold mb-4">{upcomingEvents[0].title}</h2>
                <p className="text-white/90 mb-6">{upcomingEvents[0].description}</p>
                <div className="space-y-3 mb-8">
                  <div className="flex items-center gap-3">
                    <Calendar className="w-5 h-5" />
                    <span>{upcomingEvents[0].date}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5" />
                    <span>{upcomingEvents[0].time}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="w-5 h-5" />
                    <span>{upcomingEvents[0].location}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Users className="w-5 h-5" />
                    <span>{upcomingEvents[0].attendees} Expected Attendees</span>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <button className="px-8 py-4 bg-white text-orange-500 hover:bg-gray-100 rounded-lg transition-colors inline-flex items-center gap-2">
                    Register Now - {upcomingEvents[0].price}
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-black mb-12">Upcoming Events</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {upcomingEvents.slice(1).map((event, index) => (
              <div
                key={index}
                className="bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-xl transition-shadow group"
              >
                <div className="aspect-video overflow-hidden">
                  <ImageWithFallback 
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm ${
                      event.type.includes("Online") || event.type.includes("Virtual")
                        ? "bg-blue-500/10 text-blue-500"
                        : "bg-orange-500/10 text-orange-500"
                    }`}>
                      {event.type.includes("Online") || event.type.includes("Virtual") ? (
                        <Video className="w-3 h-3" />
                      ) : (
                        <MapPin className="w-3 h-3" />
                      )}
                      {event.type}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-black mb-3">{event.title}</h3>
                  <p className="text-gray-600 mb-4 text-sm line-clamp-2">{event.description}</p>
                  <div className="space-y-2 mb-4 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-orange-500" />
                      {event.date}
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-orange-500" />
                      {event.time}
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-orange-500" />
                      {event.attendees} Attendees
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                    <span className="text-lg font-bold text-orange-500">{event.price}</span>
                    <button className="px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-lg transition-colors text-sm">
                      Register
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Past Events */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-black mb-12">Past Events - Watch Recordings</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {pastEvents.map((event, index) => (
              <div
                key={index}
                className="p-6 bg-gray-50 border border-gray-200 rounded-xl hover:border-orange-500 transition-all"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="w-12 h-12 bg-orange-500 text-white rounded-lg flex items-center justify-center">
                    <Video className="w-6 h-6" />
                  </div>
                  {event.recording && (
                    <span className="px-2 py-1 bg-green-500/10 text-green-600 text-xs rounded-full">
                      Available
                    </span>
                  )}
                </div>
                <h3 className="font-bold text-black mb-2">{event.title}</h3>
                <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {event.date}
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-3 h-3" />
                    {event.attendees}
                  </div>
                </div>
                <button className="text-orange-500 hover:text-orange-600 font-semibold text-sm inline-flex items-center gap-2">
                  Watch Recording
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Newsletter />
        </div>
      </section>

      <Footer />
    </div>
  );
}
