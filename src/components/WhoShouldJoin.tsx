import { Code, Settings, Rocket, Crown } from "lucide-react";

export default function WhoShouldJoin() {
  const audiences = [
    {
      icon: <Code className="h-6 w-6 text-white" />,
      title: "Tech Professionals",
      description: "Enhance expertise, embrace new technologies, and drive technical innovation within your organization.",
      color: "bg-blue-500",
    },
    {
      icon: <Settings className="h-6 w-6 text-white" />,
      title: "Non-Tech Professionals",
      description: "Adapt digitally, understand technical concepts, and collaborate effectively in tech-driven environments.",
      color: "bg-teal-500",
    },
    {
      icon: <Rocket className="h-6 w-6 text-white" />,
      title: "Emerging Professionals",
      description: "Develop powerful foundational skills for rapid career growth and increased workplace impact.",
      color: "bg-indigo-500",
    },
    {
      icon: <Crown className="h-6 w-6 text-white" />,
      title: "Senior Professionals",
      description: "Strengthen leadership capabilities and enhance strategic decision-making in digital transformation.",
      color: "bg-purple-500",
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-semibold text-universal uppercase tracking-wider mb-2">Who Should Join?</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-gray-900">Strategic Skill Enhancement for Every Role</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {audiences.map((audience, index) => (
            <div 
              key={index} 
              className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow relative overflow-hidden"
            >
              <div className={`absolute top-0 right-0 w-24 h-24 rounded-bl-full opacity-10 ${audience.color}`}></div>
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 shadow-sm ${audience.color}`}>
                {audience.icon}
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-3">{audience.title}</h4>
              <p className="text-gray-600 leading-relaxed text-sm">
                {audience.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
