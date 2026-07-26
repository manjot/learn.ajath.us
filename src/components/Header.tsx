import Link from 'next/link';
import { Search } from 'lucide-react';

export default function Header() {
  return (
    <header className="flex h-14 items-center justify-between px-4 border-b border-gray-200/50 bg-white sticky top-0 z-50">
      <div className="flex items-center gap-2">
        <Link href="/" className="flex items-center gap-2">
          {/* Mock Replit Logo */}
          <div className="flex gap-[2px]">
            <div className="w-2 h-2 rounded-sm bg-[#F26233]"></div>
            <div className="w-2 h-2 rounded-sm bg-[#F26233]"></div>
            <div className="w-2 h-2 rounded-sm bg-[#F26233]"></div>
          </div>
        </Link>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative group">
          <div className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400 group-hover:text-gray-500 transition-colors">
            <Search className="w-4 h-4" />
          </div>
          <input 
            type="text" 
            placeholder="Search" 
            className="h-8 w-64 bg-gray-100 rounded-md pl-9 pr-10 text-[13px] outline-none focus:ring-1 focus:ring-gray-300 transition-shadow placeholder:text-gray-500"
          />
          <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-0.5">
            <span className="text-[10px] text-gray-400 font-medium bg-white px-1.5 py-0.5 rounded border border-gray-200">⌘</span>
            <span className="text-[10px] text-gray-400 font-medium bg-white px-1.5 py-0.5 rounded border border-gray-200">K</span>
          </div>
        </div>
        
        {/* User Avatar Placeholder */}
        <div className="w-7 h-7 rounded-full bg-blue-100 border border-blue-200 flex items-center justify-center text-blue-700 text-xs font-semibold cursor-pointer">
          A
        </div>
      </div>
    </header>
  );
}
