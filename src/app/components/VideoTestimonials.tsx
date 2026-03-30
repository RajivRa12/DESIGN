import { Play, Star } from "lucide-react";
import { useState } from "react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export default function VideoTestimonials() {
  const [activeVideo, setActiveVideo] = useState<number | null>(null);

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Chief Risk Officer, TechCorp",
      thumbnail: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMGJ1c2luZXNzfGVufDF8fHx8MTc3NDY5MDA5M3ww&ixlib=rb-4.1.0&q=80&utm_source=figma&utm_medium=referral",
      quote: "The advisory services transformed our digital risk strategy completely.",
      duration: "2:45"
    },
    {
      name: "Michael Chen",
      role: "Security Director, FinanceHub",
      thumbnail: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtYW4lMjBidXNpbmVzc3xlbnwxfHx8fDE3NzQ2OTAxMTJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      quote: "Completing the Cyber Risk Professional program elevated my entire career.",
      duration: "3:12"
    },
    {
      name: "Emily Rodriguez",
      role: "Compliance Manager, DataSecure",
      thumbnail: "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMGJ1c2luZXNzJTIwc21pbGV8ZW58MXx8fHwxNzc0Njg5MDcxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      quote: "Outstanding training quality with practical insights that we use daily.",
      duration: "2:58"
    }
  ];

  return (
    <div>
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-black mb-4">Hear From Our Community</h2>
        <p className="text-xl text-gray-600">
          Watch success stories from professionals who transformed their careers
        </p>
      </div>
      <div className="grid md:grid-cols-3 gap-8">
        {testimonials.map((testimonial, index) => (
          <div
            key={index}
            className="group cursor-pointer"
            onClick={() => setActiveVideo(index)}
          >
            <div className="relative aspect-video rounded-2xl overflow-hidden mb-4">
              <ImageWithFallback 
                src={testimonial.thumbnail}
                alt={testimonial.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors flex items-center justify-center">
                <div className="w-16 h-16 bg-orange-500 hover:bg-orange-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Play className="w-8 h-8 text-white ml-1" fill="white" />
                </div>
              </div>
              <div className="absolute bottom-4 right-4 px-2 py-1 bg-black/70 text-white text-xs rounded">
                {testimonial.duration}
              </div>
            </div>
            <div className="flex gap-1 mb-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-orange-500 text-orange-500" />
              ))}
            </div>
            <p className="text-gray-600 italic mb-3">"{testimonial.quote}"</p>
            <div className="font-semibold text-black">{testimonial.name}</div>
            <div className="text-sm text-gray-500">{testimonial.role}</div>
          </div>
        ))}
      </div>

      {/* Video Modal */}
      {activeVideo !== null && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setActiveVideo(null)}
        >
          <div className="max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
            <div className="relative aspect-video bg-black rounded-xl overflow-hidden">
              <ImageWithFallback 
                src={testimonials[activeVideo].thumbnail}
                alt={testimonials[activeVideo].name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-white text-center">
                  <Play className="w-20 h-20 mx-auto mb-4" />
                  <p className="text-lg">Video Player - {testimonials[activeVideo].name}</p>
                  <p className="text-sm text-gray-400 mt-2">Click outside to close</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
