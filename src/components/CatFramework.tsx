import { Search, Map, Zap } from "lucide-react";

export default function CatFramework() {
  const steps = [
    {
      number: "01",
      icon: <Search className="h-8 w-8 text-white" />,
      title: "Skill Gap Analysis",
      description: "Assess team skill gaps and developmental needs through comprehensive diagnostic tools.",
    },
    {
      number: "02",
      icon: <Map className="h-8 w-8 text-white" />,
      title: "Customized Training Plan",
      description: "Create a tailored learning roadmap addressing specific organizational goals and technical requirements.",
    },
    {
      number: "03",
      icon: <Zap className="h-8 w-8 text-white" />,
      title: "Flexible Program Delivery",
      description: "Deliver adaptable programs aligned with industry standards and operational schedules.",
    },
  ];

  return (
    <section id="cat" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-64 h-64 bg-universal-light rounded-full opacity-30 blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-semibold text-universal uppercase tracking-wider mb-2">The CAT Framework</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Proven Approach to Learning Excellence</h3>
          <p className="text-lg text-gray-600">How We Deliver Results That Matter?</p>
        </div>

        <div className="relative">
          {/* Connecting line for desktop */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-gray-100 -translate-y-1/2 z-0">
            <div className="absolute top-0 left-0 h-full bg-universal w-2/3 opacity-20"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative z-10">
            {steps.map((step, index) => (
              <div key={index} className="flex flex-col items-center text-center relative group">
                <div className="w-20 h-20 bg-universal rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/30 mb-8 transform group-hover:-translate-y-2 transition-transform duration-300 relative">
                  {step.icon}
                  <div className="absolute -top-3 -right-3 w-8 h-8 bg-gray-900 text-white rounded-full flex items-center justify-center text-xs font-bold border-2 border-white">
                    {step.number}
                  </div>
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-4">{step.title}</h4>
                <p className="text-gray-600 leading-relaxed px-4">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
