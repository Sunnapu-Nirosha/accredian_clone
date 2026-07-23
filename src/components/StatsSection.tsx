export default function StatsSection() {
  const stats = [
    {
      value: "10K+",
      label: "Professionals Trained",
      description: "For exceptional career success and growth.",
    },
    {
      value: "200+",
      label: "Sessions Delivered",
      description: "With unmatched learning excellence and practical insights.",
    },
    {
      value: "5K+",
      label: "Active Learners",
      description: "Engaged in dynamic courses and interactive learning.",
    },
  ];

  return (
    <section id="stats" className="py-20 bg-gray-50 border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-semibold text-universal uppercase tracking-wider mb-2">Our Track Record</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-gray-900">The Numbers Behind Our Success</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <div 
              key={index} 
              className="bg-white rounded-2xl p-8 text-center shadow-sm hover:shadow-md transition-shadow border border-gray-100"
            >
              <div className="text-5xl font-bold text-universal mb-4">{stat.value}</div>
              <h4 className="text-xl font-semibold text-gray-900 mb-2">{stat.label}</h4>
              <p className="text-gray-600 leading-relaxed">{stat.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
