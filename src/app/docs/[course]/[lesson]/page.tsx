export default function LessonPage() {
  return (
    <div className="max-w-3xl mx-auto px-8 py-12">
      <div className="mb-2">
        <span className="text-gray-500 text-[13px] font-medium tracking-wide">AI Foundations</span>
      </div>
      
      <h1 className="text-[32px] font-semibold text-gray-900 mb-6 tracking-tight">What's an app?</h1>
      
      <p className="text-[17px] text-gray-600 mb-8 leading-relaxed max-w-2xl">
        Learn what apps are and why building your own is more accessible than ever with AI.
      </p>

      <div className="flex items-center gap-3 mb-8">
        <span className="px-2 py-0.5 bg-blue-50 text-blue-600 rounded text-[11px] font-semibold uppercase tracking-wider">
          Concept
        </span>
        <span className="text-gray-500 text-[13px]">
          ~5 min
        </span>
      </div>

      {/* Video Placeholder */}
      <div className="w-full aspect-video bg-gray-100 rounded-xl mb-12 flex items-center justify-center relative overflow-hidden group border border-gray-200">
        <div className="absolute inset-0 bg-gradient-to-br from-yellow-300 via-orange-400 to-red-400 opacity-20"></div>
        <div className="absolute -left-1/4 -top-1/4 w-full h-full bg-gradient-to-br from-orange-500 to-transparent rounded-full blur-3xl opacity-30 mix-blend-multiply"></div>
        <div className="absolute -right-1/4 -bottom-1/4 w-full h-full bg-gradient-to-tl from-red-500 to-transparent rounded-full blur-3xl opacity-30 mix-blend-multiply"></div>
        
        <h2 className="text-5xl font-bold text-[#0F172A] z-10 text-center tracking-tight leading-[1.1]">
          What's an <br/> app?
        </h2>
        
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-16 h-12 bg-red-600 rounded-xl flex items-center justify-center cursor-pointer hover:scale-105 transition-transform shadow-lg z-20">
             <div className="w-0 h-0 border-t-8 border-t-transparent border-l-[14px] border-l-white border-b-8 border-b-transparent ml-1"></div>
          </div>
        </div>
      </div>

      <div className="prose prose-gray max-w-none text-[15px] leading-relaxed text-gray-700">
        <p className="mb-4">
          Software is all around us. From the alarm clock that wakes us up in the morning, to the social media site that connects us to our loved ones, to the web browsers you're reading this on! An application, or <strong>app</strong>, is software designed to perform a specific task for a specific type of person.
        </p>
        <p className="mb-4">
          For decades, building software required specialized education and rigorous training. But the rise of Artificial Intelligence is changing that.
        </p>
        <p className="mb-4">
          With modern tools, you no longer need to write every line of code yourself. Instead, you can describe what you want, and AI helps you build it. This fundamentally shifts software development from a highly technical skill to a creative and accessible one.
        </p>
      </div>
    </div>
  );
}
