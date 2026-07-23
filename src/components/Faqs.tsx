"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

export default function Faqs() {
  const [activeTab, setActiveTab] = useState("Course");
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const tabs = ["Course", "Delivery", "Miscellaneous"];

  const faqs = {
    Course: [
      {
        q: "What types of corporate training programs does Accredian offer?",
        a: "Accredian offers a wide range of specialized programs including Gen-AI Mastery, Product Innovation, Leadership Elevation, and Digital Enterprise transformation tailored for your specific organizational needs."
      },
      {
        q: "What domain specializations are available?",
        a: "We cover multiple domains including IT, Healthcare, Retail, Finance, Manufacturing, and specialized topics like Machine Learning, Design, Analytics, Cybersecurity, and Cloud computing."
      },
      {
        q: "Can the curriculum be customized for our team?",
        a: "Absolutely! We conduct a thorough Skill Gap Analysis and create a tailored learning roadmap to address your specific organizational goals."
      }
    ],
    Delivery: [
      {
        q: "How are the training sessions delivered?",
        a: "We offer flexible delivery modes including live online, in-person workshops, and hybrid models depending on your team's preference and geographic distribution."
      },
      {
        q: "Who are the instructors?",
        a: "Our programs are led by industry-expert practitioners with decades of real-world experience from top tier companies."
      }
    ],
    Miscellaneous: [
      {
        q: "How do we track employee progress?",
        a: "We provide a comprehensive dashboard for leadership to track attendance, engagement metrics, assessment scores, and overall ROI."
      },
      {
        q: "What is the typical duration of a program?",
        a: "Program duration varies based on the specialization and depth required, ranging from intensive 2-day workshops to comprehensive 6-month executive programs."
      }
    ]
  };

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faqs" className="py-24 bg-gray-50 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Frequently Asked Questions</h2>
        </div>

        <div className="flex flex-col md:flex-row gap-8 lg:gap-16">
          {/* Tabs */}
          <div className="w-full md:w-1/4">
            <div className="flex flex-row md:flex-col space-x-2 md:space-x-0 md:space-y-2 overflow-x-auto pb-4 md:pb-0">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => {
                    setActiveTab(tab);
                    setOpenIndex(0);
                  }}
                  className={`px-6 py-4 rounded-lg font-semibold text-left whitespace-nowrap transition-colors border ${
                    activeTab === tab
                      ? "bg-white text-universal border-gray-200 shadow-sm"
                      : "bg-transparent text-gray-500 border-transparent hover:bg-gray-100 hover:text-gray-900"
                  }`}
                >
                  {tab === "Course" ? "About the Course" : tab === "Delivery" ? "About the Delivery" : "Miscellaneous"}
                </button>
              ))}
            </div>
          </div>

          {/* Accordion */}
          <div className="w-full md:w-3/4">
            <div className="space-y-4">
              {faqs[activeTab as keyof typeof faqs].map((faq, index) => (
                <div 
                  key={index} 
                  className={`border rounded-xl transition-colors duration-200 ${
                    openIndex === index ? "bg-white border-blue-100 shadow-sm" : "bg-white border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full px-6 py-5 text-left flex justify-between items-center focus:outline-none"
                  >
                    <span className={`font-semibold text-lg ${openIndex === index ? "text-universal" : "text-gray-900"}`}>
                      {faq.q}
                    </span>
                    <span className={`ml-6 flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full ${
                      openIndex === index ? "bg-universal-light text-universal" : "bg-gray-100 text-gray-500"
                    }`}>
                      {openIndex === index ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                    </span>
                  </button>
                  <div 
                    className={`overflow-hidden transition-all duration-300 ease-in-out ${
                      openIndex === index ? "max-h-96 opacity-100 pb-5" : "max-h-0 opacity-0"
                    }`}
                  >
                    <p className="px-6 text-gray-600 leading-relaxed">
                      {faq.a}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
