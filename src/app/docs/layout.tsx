"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, ChevronRight, Layout, PlaySquare, FileText } from "lucide-react";
import { useState } from "react";

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [aiExpanded, setAiExpanded] = useState(true);
  const [enterpriseExpanded, setEnterpriseExpanded] = useState(true);

  const aiLessons = [
    { id: "what-is-an-app", title: "What's an app?", slug: "lesson-1" },
    { id: "intro-to-ai", title: "Introduction to AI", slug: "lesson-2" },
    { id: "vibe-coding", title: "What is vibe coding?", slug: "lesson-3" },
    { id: "first-app", title: "Your first app", slug: "lesson-4" },
    { id: "buildable-idea", title: "What makes an idea buildable?", slug: "lesson-5" },
    { id: "scope-project", title: "Scope your next project", slug: "lesson-6" },
    { id: "build-idea", title: "Build your idea", slug: "lesson-7" },
  ];

  const enterpriseLessons = [
    { id: "designers", title: "Ajath for Designers", slug: "lesson-1" },
    { id: "design-system", title: "Encoding Your Design System", slug: "lesson-2" },
    { id: "product-managers", title: "Ajath for Product Managers", slug: "lesson-3" },
    { id: "parallelism", title: "Managing Projects Efficiently with Parallelism", slug: "lesson-4" },
    { id: "citizen-developers", title: "Ajath for Citizen Developers", slug: "lesson-5" },
    { id: "data", title: "Making Sense of Your Data", slug: "lesson-6" },
  ];

  return (
    <div className="flex flex-1 overflow-hidden h-[calc(100vh-56px)]">
      {/* Sidebar */}
      <aside className="w-72 border-r border-gray-200/50 bg-[#FAFAFA] flex flex-col overflow-hidden hidden md:flex">
        <div className="p-4 border-b border-gray-200/50 flex items-center justify-between">
          <div className="relative flex-1">
            <input 
              type="text" 
              placeholder="Search" 
              className="w-full bg-white border border-gray-200 rounded-md pl-8 pr-3 py-1.5 text-sm outline-none focus:ring-1 focus:ring-gray-300 transition-shadow"
            />
            <div className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
            </div>
            <div className="absolute right-2 top-1/2 -translate-y-1/2">
              <span className="text-[10px] text-gray-400 bg-gray-50 px-1 py-0.5 rounded border border-gray-100">⌘K</span>
            </div>
          </div>
          <button className="ml-2 p-1.5 text-gray-400 hover:text-gray-600 rounded-md hover:bg-gray-200">
             <Layout className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto py-4 custom-scrollbar">
          {/* AI Foundations Group */}
          <div className="mb-2">
            <button 
              onClick={() => setAiExpanded(!aiExpanded)}
              className="w-full flex items-center justify-between px-4 py-2 text-[13px] font-medium text-gray-700 hover:bg-gray-100/50"
            >
              <span>AI Foundations</span>
              {aiExpanded ? <ChevronDown className="w-4 h-4 text-gray-400" /> : <ChevronRight className="w-4 h-4 text-gray-400" />}
            </button>
            {aiExpanded && (
              <div className="mt-1 pb-2">
                {aiLessons.map((lesson) => {
                  const isActive = pathname.includes(`/docs/ai-foundations/${lesson.slug}`);
                  return (
                    <Link 
                      key={lesson.id} 
                      href={`/docs/ai-foundations/${lesson.slug}`}
                      className={`block px-8 py-2 text-[13px] ${
                        isActive 
                          ? "bg-[#F1F3F5] text-gray-900 font-medium relative before:absolute before:left-4 before:top-0 before:bottom-0 before:w-0.5 before:bg-[#8B5CF6]" 
                          : "text-gray-600 hover:bg-gray-100/50"
                      }`}
                    >
                      {lesson.title}
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          {/* Enterprise Foundations Group */}
          <div className="mb-2">
            <button 
              onClick={() => setEnterpriseExpanded(!enterpriseExpanded)}
              className="w-full flex items-center justify-between px-4 py-2 text-[13px] font-medium text-gray-700 hover:bg-gray-100/50"
            >
              <span>Enterprise Foundations</span>
              {enterpriseExpanded ? <ChevronDown className="w-4 h-4 text-gray-400" /> : <ChevronRight className="w-4 h-4 text-gray-400" />}
            </button>
            {enterpriseExpanded && (
              <div className="mt-1 pb-2">
                {enterpriseLessons.map((lesson) => {
                  const isActive = pathname.includes(`/docs/enterprise-foundations/${lesson.slug}`);
                  return (
                    <Link 
                      key={lesson.id} 
                      href={`/docs/enterprise-foundations/${lesson.slug}`}
                      className={`block px-8 py-2 text-[13px] ${
                        isActive 
                          ? "bg-[#F1F3F5] text-gray-900 font-medium relative before:absolute before:left-4 before:top-0 before:bottom-0 before:w-0.5 before:bg-[#8B5CF6]" 
                          : "text-gray-600 hover:bg-gray-100/50"
                      }`}
                    >
                      {lesson.title}
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Bottom Actions */}
        <div className="p-4 border-t border-gray-200/50 bg-white grid grid-cols-2 gap-2">
           <Link href="https://ajath.us/canvas" className="bg-[#8B5CF6] hover:bg-[#7C3AED] text-white py-2 rounded-md text-[13px] font-medium transition-colors text-center">
             Start building
           </Link>
           <button className="bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 py-2 rounded-md text-[13px] font-medium transition-colors text-center">
             Docs
           </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto bg-white">
        {children}
      </main>
    </div>
  );
}
