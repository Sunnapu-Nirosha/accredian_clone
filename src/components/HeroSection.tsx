import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export default function HeroSection() {
  return (
    <section id="home" className="pt-20 pb-24 md:pt-32 md:pb-36 overflow-hidden relative">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[600px] h-[600px] bg-universal-light rounded-full opacity-50 blur-3xl -z-10 hidden md:block"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-[400px] h-[400px] bg-blue-50 rounded-full opacity-50 blur-3xl -z-10 hidden md:block"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12 lg:gap-20">
          
          {/* Content */}
          <div className="w-full md:w-1/2 space-y-8 relative z-10">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              Next-Gen <span className="text-universal">Expertise</span> <br className="hidden lg:block" />
              for Your <span className="text-universal">Enterprise</span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-600 max-w-lg leading-relaxed">
              Cultivate high-performance teams through expert learning. Drive innovation and growth with our tailored enterprise solutions.
            </p>
            
            <ul className="space-y-4">
              {[
                "Tailored Solutions for Your Business",
                "Industry-Leading Insights & Curriculum",
                "Expert Guidance from Top Mentors"
              ].map((point, index) => (
                <li key={index} className="flex items-center text-gray-700 font-medium">
                  <CheckCircle2 className="h-5 w-5 text-universal mr-3 flex-shrink-0" />
                  {point}
                </li>
              ))}
            </ul>
            
            <div className="pt-4 flex flex-col sm:flex-row gap-4">
              <Link 
                href="#contact" 
                className="bg-universal hover:bg-universal-hover text-white px-8 py-4 rounded-xl text-lg font-semibold transition-colors shadow-lg shadow-blue-500/30 flex items-center justify-center group"
              >
                Enquire Now
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link 
                href="#howItWorks" 
                className="bg-white hover:bg-gray-50 text-gray-800 border border-gray-200 px-8 py-4 rounded-xl text-lg font-semibold transition-colors flex items-center justify-center"
              >
                Learn More
              </Link>
            </div>
          </div>
          
          {/* Image/Illustration */}
          <div className="w-full md:w-1/2 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-gray-100 bg-white aspect-[4/3] group">
              <div className="absolute inset-0 bg-gradient-to-tr from-universal/10 to-transparent z-10 rounded-2xl"></div>
              {/* Using a placeholder gradient since we don't have the actual image assets */}
              <div className="w-full h-full bg-slate-100 flex items-center justify-center relative overflow-hidden">
                {/* Abstract decorative elements to simulate an enterprise learning graphic */}
                <div className="absolute top-10 left-10 w-24 h-24 bg-blue-200 rounded-lg opacity-60 rotate-12 group-hover:rotate-45 transition-transform duration-700"></div>
                <div className="absolute bottom-20 right-10 w-32 h-32 bg-universal-light rounded-full opacity-60 group-hover:scale-110 transition-transform duration-700"></div>
                <div className="absolute top-1/4 right-1/4 w-40 h-40 border-4 border-dashed border-gray-300 rounded-full opacity-40 animate-spin-slow"></div>
                
                <div className="relative z-20 text-center p-8 bg-white/80 backdrop-blur-sm rounded-xl shadow-sm border border-white">
                  <div className="flex -space-x-4 justify-center mb-4">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className={`w-12 h-12 rounded-full border-2 border-white flex items-center justify-center font-bold text-white shadow-sm ${
                        i === 1 ? 'bg-blue-500' : i === 2 ? 'bg-indigo-500' : i === 3 ? 'bg-purple-500' : 'bg-rose-500'
                      }`}>
                        {String.fromCharCode(64 + i)}
                      </div>
                    ))}
                  </div>
                  <p className="font-semibold text-gray-800">10,000+ Teams Empowered</p>
                  <p className="text-sm text-gray-500">Join industry leaders today</p>
                </div>
              </div>
            </div>
            
            {/* Floating badge */}
            <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-xl border border-gray-100 flex items-center gap-4 animate-bounce-slow">
              <div className="w-12 h-12 bg-universal-light rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-universal" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <div>
                <p className="text-sm text-gray-500 font-medium">Average ROI</p>
                <p className="text-xl font-bold text-gray-900">150%</p>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
