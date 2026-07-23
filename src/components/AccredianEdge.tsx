import { Lightbulb, Target, TrendingUp, Users } from "lucide-react";

export default function AccredianEdge() {
  const edges = [
    {
      icon: <Lightbulb className="h-8 w-8 text-universal" />,
      title: "Strategic Alignment",
      description: "Programs designed to align with your organization's core objectives and drive meaningful impact.",
    },
    {
      icon: <Target className="h-8 w-8 text-universal" />,
      title: "Customized Curriculum",
      description: "Tailored content that addresses specific skill gaps and industry challenges for your team.",
    },
    {
      icon: <Users className="h-8 w-8 text-universal" />,
      title: "Expert Practitioners",
      description: "Learn directly from industry leaders with decades of practical, hands-on experience.",
    },
    {
      icon: <TrendingUp className="h-8 w-8 text-universal" />,
      title: "Measurable ROI",
      description: "Clear metrics and assessments to track progress and demonstrate return on investment.",
    },
  ];

  return (
    <section id="accredianEdge" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-semibold text-universal uppercase tracking-wider mb-2">The Accredian Edge</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-gray-900">Key Aspects of Our Strategic Training</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {edges.map((edge, index) => (
            <div 
              key={index} 
              className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-shadow border border-gray-100 group"
            >
              <div className="w-16 h-16 bg-universal-light rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                {edge.icon}
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-3">{edge.title}</h4>
              <p className="text-gray-600 leading-relaxed">{edge.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
