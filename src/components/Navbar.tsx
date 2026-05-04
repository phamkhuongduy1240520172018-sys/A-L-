import { motion } from 'motion/react';

export default function Navbar() {
  return (
    <nav className="fixed top-4 left-0 right-0 z-50 px-8 lg:px-16 py-3">
      <div className="flex items-center justify-between">
        {/* Left: Logo */}
        <div className="flex items-center gap-2">
          {/* Fallback to Lucide if image missing */}
          <div className="h-10 w-10 flex items-center justify-center bg-white rounded-xl">
             <span className="text-black font-heading italic font-bold text-xl">S</span>
          </div>
        </div>

        {/* Center: Desktop Nav Removed per request */}

        {/* Mobile: Simple Menu Trigger (Optional but keep it clean) */}
        <div className="md:hidden">
          <button className="bg-white text-black rounded-full px-4 py-2 text-sm font-medium">
            Contact
          </button>
        </div>
      </div>
    </nav>
  );
}
