import { ReactNode } from "react";
import Link from "next/link";
import { LayoutDashboard, ArrowLeft } from "lucide-react";

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-50 flex">
      {/* Sidebar */}
      <aside className="w-64 border-r border-neutral-800 bg-neutral-900 p-6 flex flex-col gap-6">
        <div className="flex items-center gap-2 font-bold text-xl text-indigo-400">
          <LayoutDashboard className="w-6 h-6" />
          Admin Panel
        </div>
        <nav className="flex flex-col gap-2">
          <Link href="/admin" className="p-3 rounded-md hover:bg-neutral-800 transition">
            Dashboard
          </Link>
          <Link href="/" className="p-3 rounded-md hover:bg-neutral-800 transition flex items-center gap-2 text-neutral-400">
            <ArrowLeft className="w-4 h-4" /> Back to Portfolio
          </Link>
        </nav>
      </aside>
      
      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}
