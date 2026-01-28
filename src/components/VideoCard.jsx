import React from 'react';
import CheckCircle from 'lucide-react/dist/esm/icons/check-circle';

export default function VideoCard({ video }) {
  return (
    <div className="flex flex-col gap-3 group cursor-pointer animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div className="relative aspect-video overflow-hidden rounded-xl bg-white/5">
        <img 
          src={video.thumbnail} 
          alt={video.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute bottom-2 right-2 bg-black/80 px-1.5 py-0.5 rounded text-[11px] font-medium text-white">
          12:45
        </div>
      </div>
      
      <div className="flex gap-3 px-1">
        <div className="flex-shrink-0">
          <img 
            src={video.channelAvatar} 
            className="w-9 h-9 rounded-full object-cover" 
            alt={video.channelName} 
          />
        </div>
        <div className="flex flex-col">
          <h3 className="text-white font-semibold text-sm line-clamp-2 leading-snug mb-1 group-hover:text-white/90">
            {video.title}
          </h3>
          <div className="flex flex-col text-[13px] text-white/60">
            <div className="flex items-center gap-1 hover:text-white transition-colors">
              <span>{video.channelName}</span>
              <CheckCircle size={12} fill="currentColor" className="text-white/40" />
            </div>
            <div className="flex items-center">
              <span>조회수 {video.views}회</span>
              <span className="mx-1">•</span>
              <span>{video.postedAt}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}