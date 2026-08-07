import Link from "next/link";
import { FileText } from "lucide-react";

export default function EnterpriseLogin() {
  return (
    <div className="flex flex-col items-center justify-center flex-1 bg-[#FAFAFA] px-4">
      <div className="w-full max-w-md text-center">
        <div className="flex items-center justify-center gap-2 mb-6">
          <div className="w-4 h-5 bg-[#8B5CF6] text-white flex items-center justify-center rounded-sm">
             <FileText className="w-3 h-3" />
          </div>
          <span className="font-semibold text-gray-900 text-lg tracking-tight">Ajath Learn</span>
        </div>
        
        <h1 className="text-2xl font-bold text-gray-900 mb-4 tracking-tight">Enterprise Foundations</h1>
        
        <p className="text-[15px] text-gray-500 mb-8 max-w-sm mx-auto leading-relaxed">
          This course requires the Enterprise package. Please contact our sales team to upgrade your account and access this content.
        </p>
        
        <div className="flex flex-col gap-3">
          <Link href="https://ajath.us">
            <button className="w-full bg-[#8B5CF6] hover:bg-[#7C3AED] text-white py-2.5 rounded-lg text-[15px] font-medium transition-colors">
              Contact Sales Team
            </button>
          </Link>

          <Link href="https://ajath.us/login">
            <button className="w-full bg-white border border-gray-200 hover:bg-gray-50 text-[#8B5CF6] py-2.5 rounded-lg text-[15px] font-medium transition-colors">
              Sign in to Ajath.us
            </button>
          </Link>
          
          <Link href="/">
            <button className="w-full bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 py-2.5 rounded-lg text-[15px] font-medium transition-colors">
              Back to courses
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
