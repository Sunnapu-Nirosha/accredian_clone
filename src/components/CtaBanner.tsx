"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";

export default function CtaBanner() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: ""
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");

    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", company: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch (error) {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="py-24 bg-universal relative overflow-hidden">
      {/* Decorative patterns */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-white opacity-5 rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-black opacity-10 rounded-full translate-y-1/2 -translate-x-1/4 blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          
          {/* Left Text */}
          <div className="w-full lg:w-1/2 text-white text-center lg:text-left">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
              Want to Learn More About Our Training Solutions?
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-xl mx-auto lg:mx-0">
              Get Expert Guidance for Your Team's Success! Let's discuss how we can tailor our programs to fit your exact needs.
            </p>
            
            <div className="hidden lg:flex flex-col space-y-4">
              <div className="flex items-center text-blue-50">
                <CheckCircle2 className="w-6 h-6 mr-3 text-blue-300" />
                <span className="text-lg">Customized curriculum design</span>
              </div>
              <div className="flex items-center text-blue-50">
                <CheckCircle2 className="w-6 h-6 mr-3 text-blue-300" />
                <span className="text-lg">Flexible delivery models</span>
              </div>
              <div className="flex items-center text-blue-50">
                <CheckCircle2 className="w-6 h-6 mr-3 text-blue-300" />
                <span className="text-lg">Dedicated success manager</span>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <div className="w-full lg:w-1/2 max-w-md mx-auto lg:mx-0 lg:ml-auto">
            <div className="bg-white rounded-2xl p-8 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-2 bg-blue-500"></div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Request a Consultation</h3>
              <p className="text-gray-500 mb-6 text-sm">Fill out the form below and our advisor will get back to you shortly.</p>
              
              {status === "success" ? (
                <div className="bg-green-50 border border-green-200 text-green-700 p-6 rounded-xl flex flex-col items-center text-center">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-4">
                    <CheckCircle2 className="w-6 h-6 text-green-600" />
                  </div>
                  <h4 className="font-bold text-lg mb-2">Request Submitted!</h4>
                  <p className="text-sm">Thank you for your interest. An advisor will contact you within 24 hours.</p>
                  <button 
                    onClick={() => setStatus("idle")}
                    className="mt-6 text-sm font-semibold text-universal hover:text-universal-hover"
                  >
                    Submit another request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-universal focus:border-universal outline-none transition-colors"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Work Email *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-universal focus:border-universal outline-none transition-colors"
                      placeholder="john@company.com"
                    />
                  </div>
                  <div>
                    <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-1">Company Name</label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-universal focus:border-universal outline-none transition-colors"
                      placeholder="Acme Corp"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">How can we help?</label>
                    <textarea
                      id="message"
                      name="message"
                      rows={3}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-universal focus:border-universal outline-none transition-colors resize-none"
                      placeholder="Tell us about your team's training needs..."
                    ></textarea>
                  </div>
                  
                  {status === "error" && (
                    <p className="text-red-500 text-sm">Something went wrong. Please try again later.</p>
                  )}

                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="w-full bg-universal hover:bg-universal-hover text-white font-bold py-3 px-4 rounded-lg flex items-center justify-center transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {status === "submitting" ? (
                      <>
                        <Loader2 className="animate-spin w-5 h-5 mr-2" />
                        Submitting...
                      </>
                    ) : (
                      <>
                        Submit Request
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
