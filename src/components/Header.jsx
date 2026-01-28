import React from 'react';
import Search from 'lucide-react/dist/esm/icons/search';
import Menu from 'lucide-react/dist/esm/icons/menu';
import Video from 'lucide-react/dist/esm/icons/video';
import Bell from 'lucide-react/dist/esm/icons/bell';
import Youtube from 'lucide-react/dist/esm/icons/youtube';
import { cn } from '../lib/utils';

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 h-14 bg-[#0F0F0F] flex items-center justify-between px-4 z-50">
      <div className="flex items-center gap-4">
        <button className="p-2 hover:bg-white/10 rounded-full text-white transition-colors">
          <Menu size={24} />
        </button>
        <div className="flex items-center gap-1 cursor-pointer">
          <Youtube className="text-[#E62117]" size={30} fill="#E62117" />
          <span className="text-white font-bold text-xl tracking-tighter">TrendTube</span>
        </div>
      </div>

      <div className="hidden md:flex flex-1 max-w-[720px] mx-10">
        <div className="flex w-full group">
          <div className="flex flex-1 items-center bg-[#121212] border border-white/10 rounded-l-full px-4 focus-within:border-blue-500 ml-8">
            <Search size={18} className="text-white/40 group-focus-within:text-white" />
            <input 
              type="text" 
              placeholder="검색" 
              className="bg-transparent border-none outline-none text-white px-3 py-2 w-full placeholder:text-white/40"
            />
          </div>
          <button className="bg-white/10 border border-l-0 border-white/10 rounded-r-full px-5 hover:bg-white/20 transition-colors">
            <Search size={20} className="text-white" />
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-4">
        <button className="p-2 hover:bg-white/10 rounded-full text-white hidden sm:block">
          <Video size={24} />
        </button>
        <button className="p-2 hover:bg-white/10 rounded-full text-white hidden sm:block">
          <Bell size={24} />
        </button>
        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-red-500 to-orange-400 cursor-pointer" />
      </div>
    </header>
  );
}