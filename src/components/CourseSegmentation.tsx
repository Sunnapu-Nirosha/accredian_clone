import { GraduationCap, Briefcase, Cpu, Signal } from "lucide-react";

export default function CourseSegmentation() {
  const segments = [
    {
      icon: <GraduationCap className="h-6 w-6 text-blue-600" />,
      title: "Program Specific",
      categories: ["Certificate", "Executive", "Post Graduate Certificate"],
      bg: "bg-blue-50",
    },
    {
      icon: <Briefcase className="h-6 w-6 text-purple-600" />,
      title: "Industry Specific",
      categories: ["IT", "Healthcare", "Retail", "Finance", "Manufacturing"],
      bg: "bg-purple-50",
    },
    {
      icon: <Cpu className="h-6 w-6 text-orange-600" />,
      title: "Topic Specific",
      categories: ["Machine Learning", "Design", "Analytics", "Cybersecurity", "Cloud"],
      bg: "bg-orange-50",
    },
    {
      icon: <Signal className="h-6 w-6 text-green-600" />,
      title: "Level Specific",
      categories: ["Senior Leadership", "Mid-Career Professionals", "Freshers"],
      bg: "bg-green-50",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-semibold text-universal uppercase tracking-wider mb-2">Tailored Course Segmentation</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-gray-900">Explore Custom-fit Courses Designed to Address Every Professional Focus</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {segments.map((segment, index) => (
            <div 
              key={index} 
              className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden flex flex-col"
            >
              <div className={`${segment.bg} p-6 flex flex-col items-center justify-center text-center`}>
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm mb-4">
                  {segment.icon}
                </div>
                <h4 className="text-xl font-bold text-gray-900">{segment.title}</h4>
              </div>
              <div className="p-6 flex-grow">
                <ul className="space-y-3">
                  {segment.categories.map((category, catIndex) => (
                    <li key={catIndex} className="flex items-center text-gray-600 text-sm font-medium">
                      <div className="w-1.5 h-1.5 rounded-full bg-gray-400 mr-3"></div>
                      {category}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
