import Link from "next/link";
import { PlayCircle, Clock, BookOpen, Share2, Clock4 } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col items-center w-full max-w-5xl mx-auto px-4 py-16">
      
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-medium text-gray-900 mb-3">Ajath Learn</h1>
        <p className="text-[15px] text-gray-600 mb-6">Set yourself up for success on your vibe coding journey</p>
        <button className="bg-[#F26233] hover:bg-[#E05222] text-white px-6 py-2 rounded-md text-sm font-medium transition-colors">
          Start learning
        </button>
      </div>

      {/* Featured Video Component Placeholder */}
      <div className="w-full max-w-4xl bg-gray-50 rounded-xl overflow-hidden shadow-sm border border-gray-100 mb-16 relative">
        <div className="aspect-video relative bg-gradient-to-br from-yellow-400 via-orange-500 to-red-500 flex items-center justify-center">
           <div className="absolute top-4 left-4 flex items-center gap-2">
             <div className="flex gap-[2px] bg-white p-1 rounded">
               <div className="w-1.5 h-1.5 rounded-sm bg-[#F26233]"></div>
               <div className="w-1.5 h-1.5 rounded-sm bg-[#F26233]"></div>
               <div className="w-1.5 h-1.5 rounded-sm bg-[#F26233]"></div>
             </div>
             <span className="text-white font-medium text-lg drop-shadow-md">Welcome to Ajath Learn</span>
           </div>
           
           <h2 className="text-7xl font-bold text-[#0F172A] z-10 text-center tracking-tight drop-shadow-sm">Ajath Learn</h2>
           
           {/* Fake Youtube play button */}
           <div className="absolute cursor-pointer hover:scale-105 transition-transform z-20">
             <div className="w-16 h-12 bg-red-600 rounded-xl flex items-center justify-center">
               <div className="w-0 h-0 border-t-8 border-t-transparent border-l-[14px] border-l-white border-b-8 border-b-transparent ml-1"></div>
             </div>
           </div>

           {/* Fake controls bottom */}
           <div className="absolute bottom-4 left-4 flex gap-2">
              <button className="bg-black/30 hover:bg-black/40 backdrop-blur text-white p-2 rounded-full transition-colors">
                <Share2 className="w-5 h-5" />
              </button>
              <button className="bg-black/30 hover:bg-black/40 backdrop-blur text-white p-2 rounded-full transition-colors flex items-center gap-1 px-3">
                <Clock4 className="w-4 h-4" />
                <span className="text-sm font-medium">Watch Later</span>
              </button>
           </div>
           
           <div className="absolute bottom-4 right-4">
             <button className="bg-black/30 hover:bg-black/40 backdrop-blur text-white px-3 py-1.5 rounded-full text-sm font-medium transition-colors">
               Watch on YouTube
             </button>
           </div>
        </div>
        <div className="p-4 bg-white border-t border-gray-100">
           <p className="text-[13px] text-gray-700 font-medium">Welcome to Ajath Learn. This course teaches you everything you need to start building with AI.</p>
        </div>
      </div>

      {/* Course Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
        
        {/* Card 1 */}
        <Link href="/docs/ai-foundations/lesson-1" className="group flex flex-col bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-md transition-all hover:border-gray-300">
          <div className="aspect-[2/1] bg-gray-50 flex items-center justify-center border-b border-gray-100 overflow-hidden relative p-8">
            <div className="absolute inset-0 bg-gradient-to-r from-orange-400 to-red-500 opacity-20"></div>
            <div className="w-3/4 h-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-full blur-xl opacity-60 absolute transform rotate-12"></div>
            <div className="w-full h-full bg-gradient-to-br from-white/40 to-transparent absolute inset-0 backdrop-blur-[2px]"></div>
            <div className="relative z-10 w-24 h-6 bg-gradient-to-r from-orange-500 to-red-500 rounded-full transform -rotate-12 group-hover:scale-105 transition-transform duration-500"></div>
          </div>
          <div className="p-5 flex flex-col items-center justify-center flex-1">
            <h3 className="text-[17px] font-medium text-gray-900 mb-2">AI foundations</h3>
            <div className="flex items-center gap-4 text-gray-500 text-[13px]">
              <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> 30 minutes</span>
              <span className="flex items-center gap-1.5"><BookOpen className="w-3.5 h-3.5" /> 7 lessons</span>
            </div>
          </div>
        </Link>

        {/* Card 2 */}
        <Link href="/enterprise-login" className="group flex flex-col bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-md transition-all hover:border-gray-300">
          <div className="aspect-[2/1] bg-gray-50 flex items-center justify-center border-b border-gray-100 overflow-hidden relative p-8">
            <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-orange-500 opacity-20"></div>
            <div className="w-3/4 h-24 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full blur-xl opacity-50 absolute transform -rotate-12"></div>
            <div className="w-full h-full bg-gradient-to-br from-white/40 to-transparent absolute inset-0 backdrop-blur-[2px]"></div>
            <div className="relative z-10 w-24 h-24 bg-transparent border-[16px] border-orange-500 rounded-full transform group-hover:scale-105 transition-transform duration-500"></div>
          </div>
          <div className="p-5 flex flex-col items-center justify-center flex-1">
            <h3 className="text-[17px] font-medium text-gray-900 mb-2">Enterprise foundations</h3>
            <div className="flex items-center gap-4 text-gray-500 text-[13px]">
              <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> 30 minutes</span>
              <span className="flex items-center gap-1.5"><BookOpen className="w-3.5 h-3.5" /> 6 lessons</span>
            </div>
          </div>
        </Link>

        {/* Card 3 - Coming Soon */}
        <div className="flex flex-col bg-white border border-gray-200 rounded-xl overflow-hidden opacity-70">
          <div className="aspect-[2/1] bg-gray-50 flex items-center justify-center border-b border-gray-100 overflow-hidden relative p-8">
            <span className="absolute z-20 text-gray-400 text-sm font-medium tracking-wide">Coming soon</span>
            <div className="absolute inset-0 bg-gradient-to-r from-red-300 to-pink-300 opacity-10"></div>
            <div className="w-3/4 h-12 bg-gradient-to-r from-red-300 to-orange-300 rounded-full blur-xl opacity-40 absolute transform rotate-12"></div>
            <div className="relative z-10 w-24 h-6 bg-gradient-to-r from-red-300 to-orange-300 rounded-full transform -rotate-12"></div>
            <div className="absolute inset-0 bg-white/40 backdrop-blur-[1px] z-10"></div>
          </div>
          <div className="p-5 flex flex-col items-center justify-center flex-1">
            <h3 className="text-[17px] font-medium text-gray-900 mb-2">Intro to Ajath</h3>
            <div className="flex items-center gap-4 text-gray-400 text-[13px]">
              <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> 45 minutes</span>
              <span className="flex items-center gap-1.5"><BookOpen className="w-3.5 h-3.5" /> 5 lessons</span>
            </div>
          </div>
        </div>

        {/* Card 4 - Coming Soon */}
        <div className="flex flex-col bg-white border border-gray-200 rounded-xl overflow-hidden opacity-70">
          <div className="aspect-[2/1] bg-gray-50 flex items-center justify-center border-b border-gray-100 overflow-hidden relative p-8">
            <span className="absolute z-20 text-gray-400 text-sm font-medium tracking-wide">Coming soon</span>
            <div className="absolute inset-0 bg-gradient-to-r from-orange-300 to-yellow-300 opacity-10"></div>
            <div className="w-3/4 h-24 bg-gradient-to-r from-orange-300 to-red-300 rounded-full blur-xl opacity-40 absolute transform -rotate-12"></div>
            <div className="relative z-10 w-24 h-24 bg-transparent border-[16px] border-orange-200 rounded-full transform"></div>
            <div className="absolute inset-0 bg-white/40 backdrop-blur-[1px] z-10"></div>
          </div>
          <div className="p-5 flex flex-col items-center justify-center flex-1">
            <h3 className="text-[17px] font-medium text-gray-900 mb-2">Advanced vibes</h3>
            <div className="flex items-center gap-4 text-gray-400 text-[13px]">
              <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> 30 minutes</span>
              <span className="flex items-center gap-1.5"><BookOpen className="w-3.5 h-3.5" /> 5 lessons</span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
