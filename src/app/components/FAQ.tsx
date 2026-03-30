import { ChevronDown } from "lucide-react";
import { useState } from "react";

const faqs = [
  {
    question: "What certifications do your programs offer?",
    answer: "All our programs offer industry-recognized certifications that align with global standards including NIST, ISO 27001, GDPR, and SOC 2. Upon completion, you'll receive a digital certificate and badge that can be shared on LinkedIn and verified by employers."
  },
  {
    question: "How long does it take to complete a program?",
    answer: "Program durations vary from 8 to 12 weeks depending on the certification. All programs are self-paced with live sessions scheduled weekly. You can complete coursework on your own schedule while meeting milestone deadlines."
  },
  {
    question: "Do I need prior experience in cybersecurity?",
    answer: "It depends on the program level. Our beginner programs require no prior experience, while intermediate and advanced certifications assume foundational knowledge. Each program page clearly states prerequisites and recommended background."
  },
  {
    question: "What is the format of the training?",
    answer: "Our training combines pre-recorded video lessons, live instructor-led sessions, hands-on labs, case studies, and group projects. You'll have access to a learning platform 24/7 with downloadable resources and a community forum."
  },
  {
    question: "Can I get a refund if I'm not satisfied?",
    answer: "Yes, we offer a 14-day money-back guarantee. If you're not satisfied with the program within the first two weeks, contact us for a full refund. No questions asked."
  },
  {
    question: "Do you offer corporate training packages?",
    answer: "Absolutely! We provide customized corporate training solutions for teams of 5 or more. This includes tailored content, dedicated support, progress tracking, and volume discounts. Contact our advisory team for a consultation."
  },
  {
    question: "How do advisory services differ from academy programs?",
    answer: "Advisory services are consulting engagements where our experts work directly with your organization to assess, design, and implement risk management strategies. Academy programs are structured learning paths for individual professional development and certification."
  },
  {
    question: "Are the programs updated with latest regulations?",
    answer: "Yes, all program content is continuously updated to reflect the latest regulatory changes, emerging threats, and industry best practices. As a student, you'll receive free access to updated materials even after completing your certification."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="space-y-4">
      {faqs.map((faq, index) => (
        <div
          key={index}
          className="bg-white border-2 border-gray-200 rounded-xl overflow-hidden"
        >
          <button
            onClick={() => setOpenIndex(openIndex === index ? null : index)}
            className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
          >
            <span className="font-semibold text-black pr-4">{faq.question}</span>
            <ChevronDown
              className={`w-5 h-5 text-orange-500 flex-shrink-0 transition-transform ${
                openIndex === index ? "rotate-180" : ""
              }`}
            />
          </button>
          {openIndex === index && (
            <div className="px-6 pb-4 text-gray-600">
              {faq.answer}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
