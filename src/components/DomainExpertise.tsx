"use client";

import { useState } from "react";
import { ChevronRight } from "lucide-react";

export default function DomainExpertise() {
  const domains = [
    "Product & Innovation Hub",
    "Gen-AI Mastery",
    "Leadership Elevation",
    "Tech & Data Insights",
    "Operations Excellence",
    "Digital Enterprise",
    "Fintech Innovation Lab",
  ];

  const [activeTab, setActiveTab] = useState(0);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-semibold text-universal uppercase tracking-wider mb-2">Our Domain Expertise</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-gray-900">Specialized Programs Designed to Fuel Innovation</h3>
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          {/* Tabs */}
          <div className="w-full md:w-1/3 flex flex-col space-y-2">
            {domains.map((domain, index) => (
              <button
                key={index}
                onClick={() => setActiveTab(index)}
                className={`flex items-center justify-between px-6 py-4 rounded-xl text-left font-medium transition-all ${
                  activeTab === index
                    ? "bg-universal text-white shadow-md"
                    : "bg-gray-50 text-gray-700 hover:bg-gray-100"
                }`}
              >
                {domain}
                {activeTab === index && <ChevronRight className="h-5 w-5" />}
              </button>
            ))}
          </div>

          {/* Content Area */}
          <div className="w-full md:w-2/3 bg-gray-50 rounded-2xl p-8 md:p-12 border border-gray-100 flex flex-col justify-center">
            <div className="max-w-xl">
              <span className="inline-block px-3 py-1 bg-universal-light text-universal rounded-full text-sm font-semibold mb-6">
                Domain Specialization
              </span>
              <h4 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                {domains[activeTab]}
              </h4>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                Empower your team with cutting-edge skills in {domains[activeTab].toLowerCase()}. 
                Our comprehensive curriculum is designed by industry experts to address current market demands and future trends.
              </p>
              
              <ul className="space-y-4 mb-8">
                {[1, 2, 3].map((i) => (
                  <li key={i} className="flex items-start">
                    <div className="mt-1 w-2 h-2 bg-universal rounded-full mr-3 flex-shrink-0"></div>
                    <span className="text-gray-700">Advanced modules focusing on practical application and real-world scenarios.</span>
                  </li>
                ))}
              </ul>

              <button className="text-universal font-semibold hover:text-universal-hover flex items-center group">
                Explore Programs
                <ChevronRight className="ml-1 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
