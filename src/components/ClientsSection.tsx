export default function ClientsSection() {
  // Placeholder array since we don't have actual partner logos
  const partners = Array.from({ length: 8 }, (_, i) => `Partner ${i + 1}`);

  return (
    <section id="clients" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-semibold text-universal uppercase tracking-wider mb-2">Our Proven Partnerships</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-gray-900">Successful Collaborations With the Industry’s Best</h3>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {partners.map((partner, index) => (
            <div 
              key={index} 
              className="flex items-center justify-center h-24 rounded-lg bg-gray-50 border border-gray-100 hover:bg-gray-100 transition-colors grayscale hover:grayscale-0"
            >
              <span className="text-xl font-bold text-gray-400">{partner}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
