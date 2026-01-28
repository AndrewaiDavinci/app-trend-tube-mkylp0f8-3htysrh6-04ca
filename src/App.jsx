import React, { useState, useMemo } from 'react';
import Header from './components/Header';
import VideoCard from './components/VideoCard';
import { MOCK_VIDEOS, CATEGORIES } from './data/mockData';
import { cn } from './lib/utils';

export default function App() {
  const [activeCategory, setActiveCategory] = useState("전체");

  const filteredVideos = useMemo(() => {
    if (activeCategory === "전체") return MOCK_VIDEOS;
    return MOCK_VIDEOS.filter(v => v.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="min-h-screen bg-[#0F0F0F] text-white">
      <Header />
      
      <main className="pt-14">
        {/* 카테고리 필터 바 */}
        <div className="sticky top-14 bg-[#0F0F0F] z-40 py-3 px-4 overflow-x-auto no-scrollbar border-b border-white/5">
          <div className="flex gap-3 whitespace-nowrap max-w-screen-2xl mx-auto">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200",
                  activeCategory === cat 
                    ? "bg-white text-black" 
                    : "bg-white/10 text-white hover:bg-white/20"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* 비디오 그리드 */}
        <div className="p-4 sm:p-6 max-w-[2000px] mx-auto">
          {filteredVideos.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-x-4 gap-y-8">
              {filteredVideos.map((video) => (
                <VideoCard key={video.id} video={video} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-white/40">
              <p className="text-lg font-medium">해당 카테고리의 영상이 없습니다.</p>
              <button 
                onClick={() => setActiveCategory("전체")}
                className="mt-4 text-[#E62117] hover:underline"
              >
                전체 보기로 돌아가기
              </button>
            </div>
          )}
        </div>
      </main>
      
      {/* 하단 여백 (모바일 네비게이션용 등) */}
      <footer className="h-20" />
    </div>
  );
}