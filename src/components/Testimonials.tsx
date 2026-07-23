import { Star } from "lucide-react";

export default function Testimonials() {
  const testimonials = [
    {
      quote: "We would like to thank Accredian for the wonderful support and the beautiful journey. The tailored curriculum addressed our specific skill gaps perfectly and the ROI was evident within months.",
      author: "Sarah Jenkins",
      role: "VP of Engineering, TechFlow",
      initials: "SJ",
      color: "bg-blue-600",
    },
    {
      quote: "Accredian's commitment to excellence is unmatched. Our team went through the Gen-AI mastery program and it completely transformed our approach to product innovation.",
      author: "Michael Chang",
      role: "Chief Product Officer, InnovateX",
      initials: "MC",
      color: "bg-purple-600",
    },
    {
      quote: "Choosing Accredian for the learning & development of our employees was a highly beneficial decision. The instructors are top-tier and the flexibility of delivery made it easy for our global teams.",
      author: "Elena Rodriguez",
      role: "Global HR Director, Synergy Solutions",
      initials: "ER",
      color: "bg-teal-600",
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-semibold text-universal uppercase tracking-wider mb-2">Testimonials from Our Partners</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-gray-900">What Our Clients Are Saying</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index} 
              className="bg-gray-50 rounded-2xl p-8 border border-gray-100 flex flex-col justify-between"
            >
              <div>
                <div className="flex space-x-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 leading-relaxed italic mb-8">
                  "{testimonial.quote}"
                </p>
              </div>
              <div className="flex items-center">
                <div className={`w-12 h-12 rounded-full ${testimonial.color} flex items-center justify-center text-white font-bold text-lg mr-4`}>
                  {testimonial.initials}
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">{testimonial.author}</h4>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
